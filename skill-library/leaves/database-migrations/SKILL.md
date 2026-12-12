---
name: database-migrations
description: "为数据库结构或数据变更设计迁移与回滚，验证兼容性、受影响范围和恢复。"
metadata:
  origin: ECC
---

# Database migration design

Identify the database/version, exact schema and affected rows, lock and transaction behavior, backup/restore ability and compatibility across app versions. Use expand/contract or phased backfills when required. Record rollback or forward recovery and what proves success.

打开同目录的 [完整专业参考](workflow-reference.md)，先定位下列标题，读取命中的小节，结束于同级标题。示例按本机版本和项目约定适配。

- Cross-stack safety and zero downtime · 「Migration Safety Checklist」、「Zero-Downtime Migration Strategy」
- PostgreSQL and Node.js tools · 「PostgreSQL Patterns」、「Prisma (TypeScript/Node.js)」、「Drizzle (TypeScript/Node.js)」、「Kysely (TypeScript/Node.js)」
- Other frameworks · 「Django (Python)」、「golang-migrate (Go)」、「Anti-Patterns」
