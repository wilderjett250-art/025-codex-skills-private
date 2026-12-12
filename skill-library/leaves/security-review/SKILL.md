---
name: security-review
description: "按明确安全目标审查输入、身份授权、秘密、支付和敏感数据，并给出防御改法。"
metadata:
  origin: ECC
---

# Defensive security review

Start with the agreed scope and real application stack. Inspect current trust boundaries, auth, input validation, secrets handling and affected data paths. Report evidence and prioritize defensive fixes. Pick language-specific secure practices only for the applicable code; use the separate threat model for assets and abuse paths.

打开同目录的 [完整专业参考](workflow-reference.md)，先定位下列标题，读取命中的小节，结束于同级标题。示例按本机版本和项目约定适配。

- Defensive checks and deployment review · 「Security Checklist」、「Pre-Deployment Security Checklist」
- Authorized defensive verification and references · 「Security Testing」、「Resources」

Language guidance is available in [security-best-practices](../security-best-practices/SKILL.md). Preserve the applicable safety and external-action constraints.
