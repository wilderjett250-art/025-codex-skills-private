import unittest
import runpy
from pathlib import Path

inventory = runpy.run_path(str(Path(__file__).with_name("mcp-health.py")))["inventory"]


class Checks(unittest.TestCase):
    servers = {"git": {"env": {"SECRET": "never-display"}}, "design": {"enabled_tools": ["read"]},
               "quiet": {"enabled": False}}

    def test_no_inventory(self):
        r = inventory(self.servers)
        self.assertEqual(r["disabled"], 1)
        self.assertTrue(all(s["visibility"] == "unknown" for s in r["servers"]))
        self.assertNotIn("never-display", str(r))

    def test_command_lookup_is_not_a_response(self):
        config = {"a": {"command": "missing-025-not-a-binary"}, "b": {"command": __import__("sys").executable}}
        a, b = inventory(config)["servers"]
        self.assertEqual(a["commandLookup"], "not-on-this-path")
        self.assertEqual(b["commandLookup"], "found")
        self.assertEqual(b["visibility"], "unknown")

    def test_method_scope(self):
        tool = "mcp__design__read"
        other = "mcp__codex_apps__git_read"
        r = inventory(self.servers, {"tools": [tool, tool, other], "checks": {tool: "error", other: "responded"}})
        design, git = r["servers"]
        self.assertEqual(design["probes"], {tool: "error"})
        self.assertEqual(design["listed"], 1)
        self.assertEqual(git["visibility"], "not-listed")
        self.assertEqual(r["otherNamespaceProbes"], {other: "responded"})

    def test_disabled_or_different(self):
        r = inventory(self.servers, {"tools": ["mcp__quiet__read", "mcp__design__write"]})
        self.assertEqual([s["server"] for s in r["servers"] if s["visibility"] == "config-differs"], ["design", "quiet"])

    def test_no_unverified_result_or_payload(self):
        for snap in [{"tools": [], "checks": {"mcp__absent__op": "responded"}},
                     {"tools": [], "args": {}}, {"tools": ["free text"]},
                     {"tools": ["mcp__a__op"], "checks": {"mcp__a__op": "private data"}}]:
            with self.assertRaises(ValueError):
                inventory(self.servers, snap)


if __name__ == "__main__":
    unittest.main()
