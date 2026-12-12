---
name: scripting-adb-for-ci
description: "用 adb 编排 Android 真机或模拟器 CI，处理分片、超时、清理和失败证据。"
license: Apache-2.0. See LICENSE for complete terms.
metadata:
  author: Jaewoong Eum (skydoves)
  keywords:
  - android-testing
  - adb
  - ci
  - bash
  - port-forwarding
  - test-orchestrator
  - parallel-fanout
  - exit-codes
  - retries
  - timeout
---

# ADB CI scripting

Use only for an existing or planned adb automation pipeline. Identify actual device serials, runner shell and host tools. Preserve instrumentation exit status, isolate parallel device operations and clean up only owned resources.

打开同目录的 [完整专业参考](workflow-reference.md)，先定位下列标题，读取命中的小节，结束于同级标题。示例按本机版本和项目约定适配。

- Connection and exit semantics · 「Prerequisites」、「Exit codes — what adb propagates」、「Port forwarding — `adb forward` vs `adb reverse`」
- Timeouts, retries and fan-out · 「Timeouts — wrap with `timeout`, not `adb -t`」、「Retries on transient errors」、「Parallel device fan-out」、「Idempotent setup + cleanup with `trap`」
- Instrumentation integration · 「Test Orchestrator wiring」、「Patterns」、「Verification」
