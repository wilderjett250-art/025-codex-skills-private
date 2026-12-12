---
name: deployment-patterns
description: "为服务确定部署、健康检查和回滚步骤，核对实际目标环境和发布结果。"
metadata:
  origin: ECC
---

# Deployment and rollback

Follow the existing repository and destination chain. Confirm artifact, stage, health behavior and recovery before mutation. Verify the same deployed build and real surface. For a known provider, use only its applicable flow below.

打开同目录的 [完整专业参考](workflow-reference.md)，先定位下列标题，读取命中的小节，结束于同级标题。示例按本机版本和项目约定适配。

- Health, environment and rollback · 「Health Checks」、「Environment Configuration」、「Rollback Strategy」、「Production Readiness Checklist」
- Release strategy, containers or CI · 「Deployment Strategies」、「Docker」、「CI/CD Pipeline」

Provider guides: [Cloudflare](../cloudflare-deploy/SKILL.md), [Netlify](../netlify-deploy/SKILL.md), [Render](../render-deploy/SKILL.md), [Vercel](../vercel-deploy/SKILL.md). Verify the actual account and stage before release.
