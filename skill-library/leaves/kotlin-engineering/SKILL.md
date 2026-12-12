---
name: kotlin-engineering
description: "用 Kotlin 实现或测试应用，按任务选协程、Flow、Android、Ktor 或数据层参考。"
---

# Kotlin engineering

Route the task to the smallest relevant reference:

- Language idioms, null safety, DSLs, structure, and general implementation: read [patterns.md](references/patterns.md).
- Structured concurrency, Flow, StateFlow, cancellation, errors, or coroutine testing: read [coroutines-and-flow.md](references/coroutines-and-flow.md).
- Exposed DSL/DAO, transactions, HikariCP, Flyway, or repositories: read [exposed-orm.md](references/exposed-orm.md).
- Ktor routing, plugins, authentication, DI, serialization, WebSockets, or `testApplication`: read [ktor-server.md](references/ktor-server.md).
- Kotest, MockK, property tests, coroutine tests, Kover, or TDD: read [testing.md](references/testing.md).

Read multiple references only for genuinely cross-cutting work. Follow the project's Kotlin, Gradle, coroutine, Ktor, and library versions.
