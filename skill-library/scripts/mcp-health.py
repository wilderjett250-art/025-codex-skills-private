#!/usr/bin/env python3
"""Read-only MCP inventory. Pass --stdin a name-only JSON snapshot from the current session.

Schema: {"tools":["mcp__server__method"],"checks":{"mcp__server__method":"responded"}}
checks are optional caller observations, never inferred from registration. A successful
probe proves only that method responded. No endpoint, arguments or payload is retained.
"""
import argparse
import json
import os
from pathlib import Path
import re
import shutil
import sys
import tomllib

NAME = re.compile(r"[A-Za-z0-9_.-]{1,128}")
TOOL = re.compile(r"mcp__([A-Za-z0-9_.-]{1,128}?)__([A-Za-z0-9_.-]{1,192})")


def inventory(servers, snapshot=None):
    observed = snapshot is not None
    if not observed:
        snapshot = {"tools": []}
    if not isinstance(snapshot, dict) or set(snapshot) - {"tools", "checks"}:
        raise ValueError("Invalid snapshot")
    names = snapshot.get("tools")
    checks = snapshot.get("checks", {})
    if not isinstance(names, list) or not isinstance(checks, dict):
        raise ValueError("Use a tool name list and a checks mapping")
    visible = {}
    for name in names:
        match = TOOL.fullmatch(name) if isinstance(name, str) else None
        if not match:
            raise ValueError("Expected fully qualified tool names only")
        visible.setdefault(match[1], set()).add(name)
    if not all(key in names and val in ("responded", "error") for key, val in checks.items()):
        raise ValueError("Probe must be a supplied tool name with a fixed outcome")

    rows = []
    disabled = 0
    for server, cfg in sorted(servers.items()):
        if not NAME.fullmatch(server):
            raise ValueError("Unsupported server identifier")
        enabled = cfg.get("enabled", True) is not False
        if not enabled:
            disabled += 1
        seen = visible.get(server, set())
        if not enabled and not seen:
            continue
        allow = cfg.get("enabled_tools")
        blocked = set(cfg.get("disabled_tools") or [])
        permitted = {n for n in seen if (allow is None or n.split("__", 2)[2] in allow)
                     and n.split("__", 2)[2] not in blocked} if enabled else set()
        state = "unknown" if not observed else "not-listed"
        if seen:
            state = "listed" if permitted == seen else "config-differs"
        command = cfg.get("command")
        launch = None
        if enabled and command:
            launch = "found" if shutil.which(command) else "not-on-this-path"
        rows.append({"server": server, "enabled": enabled, "visibility": state,
                     "commandLookup": launch,
                     "listed": len(seen) if observed else None,
                     "probes": {n: checks[n] for n in sorted(seen) if n in checks}})
    other = {n: checks[n] for n in checks if TOOL.fullmatch(n)[1] not in servers}
    return {"configured": len(servers), "disabled": disabled, "servers": rows,
            "otherNamespaceProbes": other,
            "scope": "Name snapshot and supplied method probes only. A plugin response does not verify a separate configured server."}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--stdin", action="store_true", help="read current name-only JSON inventory")
    parser.add_argument("--config", type=Path, default=Path(os.environ.get("CODEX_HOME") or Path.home() / ".codex") / "config.toml")
    args = parser.parse_args()
    try:
        cfg = tomllib.loads(args.config.read_text(encoding="utf-8-sig"))
        snapshot = json.loads(sys.stdin.read()) if args.stdin else None
        if args.stdin and snapshot is None:
            raise ValueError("Empty snapshot")
        print(json.dumps(inventory(cfg.get("mcp_servers", {}), snapshot), indent=2))
    except (OSError, ValueError, AttributeError, TypeError):
        parser.exit(2, "Cannot read MCP inventory. Check config and name-only input. No raw content displayed.\n")


if __name__ == "__main__":
    main()
