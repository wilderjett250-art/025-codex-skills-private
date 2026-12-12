---
name: docker-patterns
description: "编排 Docker 容器和 Compose 服务，处理网络、卷、本地开发和镜像安全。"
metadata:
  origin: ECC
---

# Docker and Compose

Inspect the real Dockerfiles, Compose config, entrypoints and persistent volumes. Distinguish local development from deployed behavior. Preserve data and network contracts, use current image/runtime versions, and check real container health.

打开同目录的 [完整专业参考](workflow-reference.md)，先定位下列标题，读取命中的小节，结束于同级标题。示例按本机版本和项目约定适配。

- Compose and networking · 「Docker Compose for Local Development」、「Networking」
- Data, security and build context · 「Volume Strategies」、「Container Security」、「.dockerignore」
- Failures and cleanup · 「Debugging」、「Anti-Patterns」

For changes to an existing single-host Compose setup, see [verified single-host Compose checks](../software-development-workflow/references/methods.md#operations-compose).
