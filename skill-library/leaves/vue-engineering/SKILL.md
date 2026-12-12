---
name: vue-engineering
description: "实现或排查 Vue 3 组件、响应式、Pinia、Vue Router 和组件测试。"
---
# Vue engineering
Inspect package versions, existing SFC conventions and the user's target behavior. Preserve Options API, JavaScript, state libraries and component organization already in use; do not migrate the stack merely to match examples.
Read only the relevant pinned reference under references/upstream/:
- Reactive values and watchers: vue-best-practices/references/reactivity.md.
- SFC/template behavior: vue-best-practices/references/sfc.md.
- Props/emits: vue-best-practices/references/component-data-flow.md.
- Composable lifecycle: vue-best-practices/references/composables.md.
- Pinia problems: the short index vue-pinia-best-practices/SKILL.md, then its matching rule.
- Router guards/params: vue-router-best-practices/SKILL.md, then the matching rule.
- Component tests: vue-testing-best-practices/SKILL.md, then the matching rule.
For a browser network or rendering issue, versioned docs or an existing Storybook library, see [web development tools](../../../skills/tool-session-optimizer/references/web-development.md). For other Vue behavior, list reference filenames and select by the observed problem. Do not preload the original vue-best-practices entry or all four foundation documents.
Upstream mandatory component counts, SFC order and blanket reading requirements are examples, not local mandates. Split components when ownership/reuse warrants it. Validate the user's original action, including state after navigation or asynchronous updates; use the existing test runner.

For symptom-driven Vue diagnostics or a requested version upgrade, see [Vue diagnosis and upgrade checks](../software-development-workflow/references/methods.md#frontend-vue).
