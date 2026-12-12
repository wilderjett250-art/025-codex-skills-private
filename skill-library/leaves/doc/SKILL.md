---
name: "doc"
description: "旧 Word 入口。一般 DOCX 模板、表格和版式走当前 Documents 工具，指定旧技术路线时再回退。"
---

# Word compatibility entry

For a general request, use the currently available `documents:documents` skill and its own runtime/template routing. This old name remains available for compatibility; it does not impose a competing authoring engine.

Use [python-docx-local](../python-docx-local/SKILL.md) only when the user explicitly chooses that local stack or the primary runtime cannot perform the actual task. Resolve the capability from current session metadata; a missing catalog row is not proof a plugin is unavailable.

Preserve the user's DOCX templates, tables, typography and page layout. Keep the source, required calculations and meaningful rendering/verification checks. Do not load both complete implementations for one work unit or install a new runtime simply to satisfy an old example. All original scripts, assets and full pre-change instructions remain preserved.
