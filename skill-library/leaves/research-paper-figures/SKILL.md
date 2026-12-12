---
name: research-paper-figures
description: "根据论文或实验材料制作、审查可复现的数据图、多面板图、结果表和图注。"
---

# Research paper figures

Start with the figure or table requested, the claim it should support, the available evidence, and the author's or venue's formatting rules. Reuse the manuscript's numbering and figure sources. Follow project-specific identifiers, file layouts and review records when the project actually uses them.

## Core rules

- Trace each data panel to its dataset, analysis script or notebook. Check units, denominators, scales, sample sizes and the meaning of error bars where relevant. With missing data, provide the figure specification and identify what is needed.
- Keep labels legible at submission size. Use accessible colors, consistent scales where comparisons require them, and editable exports when appropriate. Describe only observations the data support.
- Check a schematic against the actual method, code or cited source, including labels, topology and arrows. A visual reference can guide composition. Preserve source attribution and disclose generated material according to the venue's rules.
- Deliver the requested figure, caption or review. Include the relevant source and verification details. Use the project's established records when a figure inventory or formal review is requested.

## Choose the current task

- For a data plot, multi-panel layout, table or caption, read the relevant section of [figure workflow](references/workflow.md). Follow the project's plotting environment and inspect the exported figure at its intended size.
- For a publication or Nature-style result plot, see [template choices](references/nature-figure-controlled-port.md). Where useful, run [the bundled renderer](scripts/nature_plot_templates.py) with a figure spec and real source data. For final submission use the relevant checks in [figure audit](references/figure-audit-standard.md).
- For network architecture, see [architecture figure conventions](references/network-architecture-figure.md). For a supplied reference that needs an editable redraw, use [draw.io and Visio workflows](references/dual-platform-diagram-replica.md). Deliver the requested source and export format.
- For provenance of the methods or changes to the template library, use [sources](references/source-map.md) or [template roadmap](references/nature-figure-template-roadmap.md) respectively.
