---
name: fsharp-testing
description: "为 F# 编写单元、集成或属性测试，按项目选用 xUnit、FsUnit 或 FsCheck。"
metadata:
  origin: ECC
---

# F# project tests

Use for F# tests once the target project and behavior are known. Read [shared .NET guidance](../software-development-workflow/stages/testing/dotnet-testing.md) for fixtures, integration and persistence.

- Assert the actual Result/Option/union cases and values. Reuse the project’s xUnit, FsUnit or Unquote conventions when present. For pure rules, keep function stubs small and state private to the test.
- For genuine invariants use the project’s property-testing framework or concrete boundary tests. Check that generated values cover relevant invalid inputs or transitions; preserve the failing seed and shrunk case when available.
- Select one optional example by heading in [preserved examples](references/examples.md). Match the project’s FsCheck API and data model, especially generators and serialization. Use the shared guide’s isolation rules for HTTP and database checks.
