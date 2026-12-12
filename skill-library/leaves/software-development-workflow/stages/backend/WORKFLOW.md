# 后端开发

## 必读规则

- 涉及重试或连续操作时，区分新的用户动作和同一次请求重放。给前端与测试一条可复现的[业务结果核对方法](../../references/experience.md#复现实例)，包括失败后可继续的位置。
- 依据产品的真实成功条件定义业务操作。核对调用方和已有实现，明确字段、认证授权、业务状态、错误和兼容约定。
- 变更写入时按业务风险处理事务、冲突、重试及幂等。结合真实表和调用关系验证结果，按全局恢复规则处理迁移和备份。
- 接口描述与实际服务应一致。给前端和测试看到可使用的契约，记录暂未接通的依赖及限制。

## 可选模板

需要记录前后端契约时用 [后端交接模板](../../templates/phase-handoff.md#backend)，复用仓库已有 OpenAPI 或接口说明。

## 按需参考

- 接口契约用 [api-design](../../../api-design/SKILL.md)。Spring Boot、FastAPI 或其他框架按当前技术栈读对应专项，比如 [springboot-engineering](../../../springboot-engineering/SKILL.md)、[fastapi-patterns](../../../fastapi-patterns/SKILL.md)。
- 代码、规范和客户端文档不一致时，读 [OpenAPI 来源与校验](../../references/methods.md#backend-openapi)。旧客户端兼容需要检查时，读 [接口兼容检查](../../../api-design/references/openapi-compatibility.md)。
- 牵涉部署或数据结构变更时，选本机 [database-migrations](../../../database-migrations/SKILL.md) 和对应数据库专项。

## 交给下一步

给前端操作、状态、字段、错误和使用条件；给测试需要核对的业务不变量和持久化结果；给运维版本、环境配置项名及迁移与恢复路径。
