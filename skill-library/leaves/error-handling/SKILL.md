---
name: error-handling
description: "为 TypeScript、Python 或 Go 设计错误分类、重试、熔断与可理解的失败提示。"
metadata:
  origin: ECC
---

# Error boundaries and recovery

Identify the caller and failure type. Preserve the cause internally, use stable user-facing errors, bound retries to transient and idempotent operations, and avoid exposing sensitive values. Keep the existing stack and error contract.

打开同目录的 [完整专业参考](workflow-reference.md)，先定位下列标题，读取命中的小节，结束于同级标题。示例按本机版本和项目约定适配。

- Language implementations · 「TypeScript / JavaScript」、「Python」、「Go」
- Retry, messaging and verification · 「Retry with Exponential Backoff」、「User-Facing Error Messages」、「Error Handling Checklist」
