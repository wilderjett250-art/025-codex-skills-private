---
name: skill-library-router
description: "个人库需要专项时，按当前动作、交付物和适用范围浏览候选，选定后按需读正文。"
---
# Find the right Skill

Use visible matching Skills or dedicated tools first. Routine direct actions need no specialist. If a specialist is useful and none is already available, the current model owns this selection:

1. Understand the request and earlier conversation. Identify the current action, requested deliverable, input and relevant platform. A mentioned technology, document or example does not by itself define the task. Honor explicit names and exclusions. Save later phases for later decisions.
2. Choose a likely discipline and family from the task meaning. Use [the capability map](references/intent-selection.md) if the category is unclear. For a reported symptom, infer the needed outcome before searching. Repeated clicks call for a flow review, crowded amounts for visual refinement, a stale production page for release diagnosis. Inspect the small family directly with `find-skills.mjs --browse`. Read its descriptions, operating conditions and boundaries. Choose by what each Skill actually delivers, including whether the inputs and tools are available.
3. If the family is uncertain or too broad, use `--list-taxonomy --discipline <direction>` or scoped `--query` for a shortlist. For a paginated family check nextOffset and use --offset N if the visible descriptions do not fit. Ranked results are suggestions. If none match, use a better category or proceed directly. Do not load a marginal match. Choose the description that delivers the requested outcome. A no-match here leaves a known family's descriptions available to browse. Use another plausible category only when there is a concrete reason.
4. Load the selected owner's full text with `node <library>/scripts/read-skill.mjs <exact-name>`. If unavailable, read the SKILL.md directly and report the missing activity count only if material. Read supporting references only as needed. Skip irrelevant candidates; a search result is not a load, and a load is not outcome evidence.

For example, a paper's multi-panel experimental data figure is a scientific figure, so browse `research-knowledge / scientific-figures` and match the data and requested output. SQL diagnosis requires a database task. Existing UI alignment needs visual refinement; a new product with an undecided audience or MVP needs product discovery first.

Use the actual Codex home. Examples:
```
node <library>/scripts/find-skills.mjs --list-capabilities
node <library>/scripts/find-skills.mjs --list-taxonomy --discipline research-knowledge
node <library>/scripts/find-skills.mjs --browse --discipline research-knowledge --family scientific-figures --limit 6
```
Optional `--query` on a browse supplies context for exclusions and eligibility, without ranking the returned descriptions. The overview path `软件开发能力/UI设计` explains roles and does not load procedures. Ranked search and the optional lexical router reuse the same catalog policy. Use the supported session route, and select a configured fallback only after observing its prerequisites.

When adding or importing a Skill into the personal library, read [Skill intake](references/skill-intake.md) before promotion or registration. Rebuild the catalog after description or classification changes.

MCP is a separate access layer. Before relying on a configured MCP, verify its tool is callable in this task. `enabled = true` in config alone is not runtime proof; a session started before a config change may need a new task or app restart. Do not enable all dormant MCPs or assume the activity dashboard includes local Skill loads. Use the [read-only availability check](../../skill-library/scripts/mcp-health.py) with a current name-only tool inventory when capabilities disagree. Zero observed calls leaves coverage unknown. The local report is `node <library>/scripts/activity-report.mjs --days 7`.

Shared-library policy: keep one maintained procedure per capability for Astra, Sol, Terra and Luna. Prefer the current primary plugin when it covers the requested operation and preserves the required account/session. A personal compatibility/fallback entry may be selected explicitly or when an observed capability/session limitation requires it. The local `--primary-runtime-unavailable` flag records that observed condition, not a way to force a preferred tool.
When the trusted model-context hook supplies current model routing, use its selected short note; a newer routing note supersedes older model-specific notes. If no trusted model metadata is supplied, use shared rules silently, without asking the user to identify the model. The hook checks on SessionStart and UserPromptSubmit, so a model switch is handled on the next submitted prompt. Only for model-specific prompting or an observed failure, consult the relevant, source-backed section of [OpenAI model notes](references/openai-model-notes.md). Do not preload four profiles, infer identity from writing style, or run model/API benchmarks unless separately requested. Local metadata, hash, link and retrieval checks do not call a model.
