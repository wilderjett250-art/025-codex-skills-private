---
name: product-discovery
description: "确定软件为谁解决什么问题、第一版做什么，产出核心任务、范围和验证假设。用于产品方案或产品经理评审。"
---
# Product discovery
Start from supplied requirements and existing product evidence. For an existing product, identify what already works before proposing changes.
- Establish the user's situation, current workaround, core job, and observable benefit. Separate facts, assumptions and proposed decisions; do not invent research, market figures, personas presented as real people, or willingness to pay.
- Ask only one decisive missing question at a time. Use conversation for already-confirmed answers. A small feature needs a small decision, not a full PRD.
- Resolve answerable facts from project docs, code and actual behavior first. Define any business term whose interpretation would change the result. For example, settle whether received means the receipt is saved or inventory is posted. Keep a consequential definition and its observable outcome in the existing brief or glossary. See [grill-with-docs](https://github.com/mattpocock/skills) for the project-grounded discussion method. Ask the highest-impact unresolved decision with a recommendation and tradeoff; stop interviewing when the current scope and acceptance are actionable. Use a bounded prototype for an empirical unknown rather than demanding certainty from conversation.
- For a new product idea, state who faces the problem, how they solve it today, and what outcome would justify switching. If the value is still uncertain, pick the cheapest check that can distinguish interest from actual use. For an inventory tool, observe one realistic receiving task with a paper or clickable prototype before expanding scope.
- Define one end-to-end first-version journey. Rank scope using impact, effort, evidence and dependency; do not manufacture numeric scores or require a fixed number of features.
- Agree observable success and failure conditions before implementation. Identify the highest-risk unknown and a cheap way to test it. Actual interviews or external messages require the user's authorization.
- For an existing-product or PM-perspective review, read [product review](references/product-review.md). A polished interface or a long feature list does not prove user value.
- Record a compact brief in an existing project document when useful: audience/context, problem, core journey, MVP boundaries, success evidence, assumptions. Explicitly requested full PRDs may use the template below.
Read only the relevant pinned PM Skills reference:
- Interview questions grounded in past behavior: [interview-script](references/interview-script/SKILL.md).
- Uncertain value/usability/viability/feasibility: [assumption mapping](references/identify-assumptions-new/SKILL.md).
- Backlog tradeoffs: [prioritization](references/prioritize-features/SKILL.md). Its separate prioritization-frameworks dependency is optional and not installed; qualitative ranking suffices without data.
- A requested PRD: [PRD template](references/create-prd/SKILL.md).
These are method references. Their fixed section counts, top-five lists, standalone-file defaults and marketing links do not expand the user's request.
Hand off the target user, main job, first-version boundaries and observable success to interaction-design when the new journey still needs design. If the journey is settled and the brief requests a new look, use frontend-design at that step. For technical tradeoffs use architecture-decisions; product-capability is for an established requirement's engineering contract. Load each later owner only when its step begins.

For competing product assumptions, see [smallest product validation](../software-development-workflow/references/methods.md#product-probe).

For a change of workflow, name one reason to switch and one capability the user cannot afford to lose. Carry a [representative task](../software-development-workflow/references/experience.md#选任务) into design. Use observed baselines only.
