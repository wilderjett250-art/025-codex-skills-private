---
name: interaction-design
description: "设计或简化用户流程、导航和表单，写清操作、失败恢复和验收方式。"
---
# Interaction design
Begin with the user's concrete job, entry point, device and existing behavior. Preserve established working flows unless their change is requested or necessary.
- Carry forward any agreed goal, scope and success condition from product discovery. Sketch the shortest understandable path to completion. Use the user's vocabulary for navigation and actions; distinguish primary, secondary and destructive actions.
- Account for entry/exit/back, progress, cancellation, retry and preserved input. Treat first use, repeated use, permission-denied and interrupted sessions where relevant.
- Define loading, empty, invalid input, partial failure, success and disabled states. An error should say what happened and what the user can do next; do not discard completed work.
- Reduce repeated input and unnecessary decisions. Provide defaults with evidence, visible labels and sensible keyboard/focus/touch behavior. Hover alone must not hide essential actions.
- Test a low-fidelity flow or actual implementation using a realistic task and representative content. On a repeated workflow, compare the actions, state visibility and recovery against the current path. Record dead ends, unclear labels and recovery failures; model review is not evidence of real user testing.
Deliver a compact flow plus a state/action table or clickable prototype as the request warrants. For new visual direction use frontend-design after the flow is clear. For micro-polish use Impeccable; do not load both as competing leads.
Match the platform's native navigation and accessibility conventions. Figma is an output route only when requested; a small flow does not require a Figma file.

For forms with important error or recovery behavior, see [form feedback checks](../software-development-workflow/references/methods.md#ui-feedback).

On a repetitive flow, hand off one [replayable interruption](../software-development-workflow/references/experience.md#复现实例), its expected recovery and the action count or state to compare.
