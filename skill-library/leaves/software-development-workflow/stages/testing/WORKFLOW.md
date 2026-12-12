# 测试与验收

从用户当前要验证的结果选下列一项。用已有用例和记录贯穿各步；单项回归从当前步骤开始。

| 当前任务 | 先读 |
| --- | --- |
| 产品能否上线、发布后关键路径是否正常 | [产品上线验收](release-acceptance.md)，按当前发布阶段判断 |
| 测试计划、需求覆盖和风险选择 | [qa-methodology](../../../qa-methodology/SKILL.md) |
| 实际网页用户操作 | [e2e-testing](../../../e2e-testing/SKILL.md) |
| 微信小程序或 Windows 原生端业务操作 | [微信小程序验收](../../../../../skills/evidence-based-acceptance/references/wechat-miniprogram.md) 或 [Windows 桌面端测试](../../../windows-desktop-e2e/SKILL.md) |
| 接口和数据行为验证 | [接口与持久化验收](../../../../../skills/evidence-based-acceptance/references/api-service.md) |
| 编写回归用例、C# 或 F# 测试 | [tdd-workflow](../../../tdd-workflow/SKILL.md)、[C# 专项](../../../csharp-testing/SKILL.md)或 [F# 专项](../../../fsharp-testing/SKILL.md)，选当前行为和栈对应的一项 |
| 判断一个原始动作是否确认通过 | [完成状态证据](../../../../../skills/evidence-based-acceptance/references/claim-gate.md) |

## 必读规则

- 有体验目标时，按相同起点、设备和数据重放[代表任务与一次中断](../../references/experience.md#复现实例)。分开报告功能、操作成本与用户反馈。未测项不推断为改善。
- 从产品成功条件、UI 交互状态、接口契约和真实目标版本设计检查。验证主路径和有实质风险的失败、重复、权限或恢复行为。
- 使用授权环境和可隔离数据。校验用户实际看到的结果，以及成功条件需要的真实持久化效果。用原始报障步骤确认修复。
- 维护已有业务断言；改动或跳过断言要注明依据。记录预期、实际、环境、版本、证据及未覆盖范围，按证据报告完成状态。

## 可选模板

没有现成测试记录时，用 [验收模板](../../templates/phase-handoff.md#testing)。单个问题可以只写一条可重放用例。

## 按需参考

- 需要把流程变成回归用例时读 [Playwright 场景计划](../../references/methods.md#testing-playwright)。需要从公开接口验证一个业务增量时，读 [业务行为小步回归](../../references/methods.md#testing-tdd) 和 [tdd-workflow](../../../tdd-workflow/SKILL.md)。

## 交给下一步

把结果按原需求条目交还给负责人，说明哪些已验证、哪些需修或待授权复验。缺陷交给所属阶段时提供可重现动作、目标版本和实际证据。
