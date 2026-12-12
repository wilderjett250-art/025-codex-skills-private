---
name: mysql-patterns
description: "设计或排查 MySQL/MariaDB 表、查询、索引、事务、复制和连接池。"
metadata:
  origin: ECC
---

# MySQL and MariaDB engineering

Check the actual engine and server version. Derive changes from schema, query plans and workload evidence. Maintain transaction and replication guarantees, and isolate changes appropriately.

打开同目录的 [完整专业参考](workflow-reference.md)，先定位下列标题，读取命中的小节，结束于同级标题。示例按本机版本和项目约定适配。

- Schema, indexes and query plans · 「Schema Defaults」、「Indexing」、「Query Patterns」、「Diagnostics」
- Locks and runtime connections · 「Transactions」、「Connection Pools」、「Replication」
- Security and server tuning · 「Security」、「Configuration」、「Anti-Patterns」、「Output Expectations」
