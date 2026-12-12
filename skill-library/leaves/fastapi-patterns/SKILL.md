---
name: fastapi-patterns
description: "为 FastAPI 实现和测试接口，用 Pydantic 校验输入，并处理依赖注入、权限和事务。"
metadata:
  origin: ECC
---

# FastAPI and Pydantic

Follow the real app factory, route, dependency and persistence ownership. Keep requests, responses and error contracts compatible. Validate actual Pydantic and FastAPI versions. Check blocking calls in async routes, auth and transaction boundaries as relevant. Use the existing project runner or client for evidence.

打开同目录的 [完整专业参考](workflow-reference.md)，先定位下列标题，读取命中的小节，结束于同级标题。示例按本机版本和项目约定适配。

- App setup · 「App Factory and Lifespan」、「Configuration with pydantic-settings」
- Schema, auth, dependency or endpoint · 「Pydantic Schemas (v2)」、「Dependency Injection」、「Router and Endpoint Design」
- Service and validation · 「Service Layer」、「Testing with httpx and pytest」、「Anti-Patterns」
