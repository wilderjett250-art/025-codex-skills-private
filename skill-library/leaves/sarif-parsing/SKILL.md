---
name: sarif-parsing
description: "读取已有 SARIF 扫描报告，按规则和位置筛选、去重、汇总或转换。"
allowed-tools: Bash Read Glob Grep
---

# SARIF results processing

Operate on existing scan output. Preserve tool and rule identifiers, source paths, fingerprints and code locations while selecting the smallest suitable parser, filter or exporter. Summarize changes in findings with traceable input evidence.

打开同目录的 [完整专业参考](workflow-reference.md)，先定位下列标题，读取命中的小节，结束于同级标题。示例按本机版本和项目约定适配。

- Schema and tool choice · 「SARIF Structure Overview」、「Tool Selection Guide」
- One scanner output · 「Strategy 1: Quick Analysis with jq」、「Strategy 2: Python with pysarif」、「Strategy 3: Python with sarif-tools」
- Aggregation and reporting · 「Strategy 4: Aggregating Multiple SARIF Files」、「Strategy 5: Extracting Actionable Data」、「Common Pitfalls and Solutions」、「CI/CD Integration Patterns」
