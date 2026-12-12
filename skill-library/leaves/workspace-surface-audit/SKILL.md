---
name: workspace-surface-audit
description: "盘点本机 Skill、钩子、插件和工具的覆盖、路由和上下文成本，找出具体调整点。"
metadata:
  origin: ECC
---
# Workspace capability audit
Inspect only the relevant metadata, entrypoints, callers and actual tool availability. Keep secret values out of output.
Separate available capabilities, misrouted or conflicting instructions, and missing integrations. Assess compatibility with this environment rather than preferring the originating framework.
For Skills, check concrete usefulness, trigger boundaries, duplicate responsibilities, progressive loading, actual dependencies and preservation of user scope. Size/popularity alone is not a quality score.
For a local size baseline, run `node <codex-home>/skill-library/scripts/audit-context-cost.mjs --home <codex-home> --limit 10`; add `--rows` only for a saved detailed audit. It reads catalog-listed Skill entrypoints, not conversations/config secrets, and reports character/byte/reference costs, not billing tokens or task quality. Use a named tokenizer separately if exact comparable token counts matter; label the encoding and whether it matches the actual model. Inspect selected expensive entries, not all bodies in model context.
For matching, test near-miss negatives and paraphrased positives. A smaller candidate list does not prove better recall. Distinguish metadata search, Skill selection and downstream task quality.
Recommend a small affected set with evidence, migration/backup needs and measurable validation. Preserve old source and license/provenance when adapting or consolidating.
Do not scan credentials, install plugins, activate tools or launch delegated work merely to create an inventory.

Use a targeted scan for a changed Skill, route or plugin. Use a whole-library inventory when explicitly asked or when the index and disk disagree. If recommending routine visibility, cite a recurring user task or concrete integration dependency; keep occasional procedures discoverable only when needed.

For a hook or configuration review, distinguish configured, enabled and observed execution. Check whether a local handler matches the triggering event and scope before treating registration as working; report the file and key without printing credential values.

For cost questions, prefer the available Codex usage or billing source with its time window. State sample coverage and distinguish local Skill activity, context size, measured token usage and billed charges. A missing cost source is missing evidence; do not install a tracker or estimate charges simply to fill the gap.
