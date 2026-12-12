# 运维

## 必读规则

- 用户仍看到旧页面时，先对照实际访问地址、前端资源指纹、接口版本和缓存层。把同一[验收任务](../../references/experience.md#交付判断)对应的真实版本交给测试，避免盲目重发或清缓存。
- 先核对授权的主机、账号、环境、项目与发布版本。沿用已验证的单机发布路线，按适用范围完成备份、恢复准备和发布前核对。
- 从同一实际部署链确认进程或容器状态、健康检查和用户可见版本。发生故障时核对当前状态，再按授权进行恢复或回滚。
- 记录实际发布结果、未完成的外部步骤，以及谁需要在什么时候接手。现有单机优先使用已建立的 SSH、日志和回滚方式。

## 可选模板

需要交给另一位维护者或验证人时，用 [运维交接模板](../../templates/phase-handoff.md#operations)，保留非机密路径和命令入口。

## 按需参考

- 发布、健康和回滚走 [deployment-patterns](../../../deployment-patterns/SKILL.md)；只读检查上线风险走 [production-audit](../../../production-audit/SKILL.md)。
- 已使用 Compose 且涉及服务依赖、卷或容器健康时，读 [单机 Compose](../../references/methods.md#operations-compose) 和 [docker-patterns](../../../docker-patterns/SKILL.md)。
- CI 失败与云厂商专项在明确使用相关服务时单独调用。沿用现有单机基础设施。

## 交给下一步

给验收方环境和构建版本、实际可访问入口、健康校验、日志和已知限制。交付后转到 [产品上线验收的发布后检查](../testing/release-acceptance.md#发布后)。给后续维护人回滚点与适用条件；分别记录已执行和待执行步骤。
