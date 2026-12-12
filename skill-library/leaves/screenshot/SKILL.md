---
name: "screenshot"
description: "按要求从操作系统截取桌面、指定窗口或区域，用于记录实际可见画面。"
---

# Desktop and system screenshots

Honor the requested surface, capture region and output path. Use the available app/browser capture API when it can capture that surface. Use an OS capture helper only when necessary, with current host permissions and storage settings. Review the returned capture before concluding it contains the requested evidence.

打开同目录的 [完整专业参考](workflow-reference.md)，先定位下列标题，读取命中的小节，结束于同级标题。示例按本机版本和项目约定适配。

- Windows · 「Windows (PowerShell helper)」
- macOS · 「macOS permission preflight (reduce repeated prompts)」、「macOS and Linux (Python helper)」
- Linux · 「macOS and Linux (Python helper)」
- Missing helper or capture error · 「Direct OS commands (fallbacks)」、「Error handling」
