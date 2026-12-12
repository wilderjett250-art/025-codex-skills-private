# 六步按需参考

按当前工作流给出的标题读对应段落。以下是本机归纳的可选做法。输入、运行环境和授权范围以实际任务为准。

## Product probe

多个未知并存时，先比较影响范围、证据强弱和验证成本。选一个会改变首版决定的假设，分别写验证动作、可观察结果和何时调整判断。比如看真实使用者能否用纸样完成一次入库，并说清保存后预期看到哪条库存记录。确认用于试验的材料和对象后再执行。

来源：[PM Skills](https://github.com/phuryn/pm-skills)、[Dean Peters](https://github.com/deanpeters/Product-Manager-Skills)。

## Product handoff

把会影响界面和业务实现的定义写清楚。每个核心任务留一条可核对的成功条件和关键失败条件。若方案还有分歧，记录为什么选择当前做法、触发重新评估的变化，以及需要谁决定。交接先复用项目原有任务单。

来源：[gstack](https://github.com/garrytan/gstack)、[Matt Pocock](https://github.com/mattpocock/skills)。

## UI review

用相同内容、视口及操作前后状态比较方案。把阻断任务、误解状态和一致性问题优先列出，逐项给观察和最小改动。只有当前问题需要时再读相应排版、可访问性、动效或反馈细节。

来源：[Jakub Krehel](https://github.com/jakubkrehel/skills)、[Impeccable](https://github.com/pbakaus/impeccable)、[Molveau](https://raw.githubusercontent.com/molveau/skills/main/skills/ui/SKILL.md)。

## UI typeset

用真实最长标签、真实数字宽度和目标屏宽检查折行、截断、表格密度与信息层级。局部图标对齐时比较文字基线和图标视觉重心，观察相同视口下的前后差异。改动遵循现有字体与设计令牌。复杂动效另核对目的、时序、输入反馈和减弱动效。

来源：[Jakub Krehel](https://github.com/jakubkrehel/skills)、[Emil Kowalski](https://github.com/emilkowalski/skills)。

## UI feedback

给表单错误提供可理解的原因和下一步，保留可继续使用的输入。核对首次操作、反复点击和聚焦顺序，按平台检查控件能否通过键盘或触控完成动作，以及成功和失败的状态是否表达准确。

来源：[Jakub Krehel](https://github.com/jakubkrehel/skills)、[Impeccable](https://github.com/pbakaus/impeccable)。

## Frontend Vue

先记录项目版本、最小复现、控制台第一条相关错误和状态经过组件的路径。区分响应式值丢失、路由复用、渲染时机和构建版本差异，按症状选一条参考。如果做版本升级，先查锁文件、官方迁移说明、安装条件和项目所用插件，再比较改动前后的行为。

来源：[Vue.js AI Skills](https://github.com/vuejs-ai/skills)、[Vue 整合版](https://github.com/KIMJINWOO4/vue-skills)。

## Frontend cross-platform

同时存在原生小程序、uni-app 或 uni-app x 文件时，先核对实际项目根、开发工具导入路径、编译链与运行目标。根据项目结构辨认源码和生成目录。记录修改从哪个源文件进入哪个产物，分别说明编译、开发工具和真机看到的结果；按平台与当前项目选择官方资料。

来源：[DCloud uni-app x](https://doc.dcloud.net.cn/uni-app-x/ai/ai-coding-tools.html)、[uni-app 官方快速上手](https://uniapp.dcloud.io/quickstart)。

## Backend openapi

先确认契约是手写维护还是从代码生成。两者有差异时，追到项目真正发布给客户端的来源。需要生成文档时复用项目工具，取实际路径、输入校验、正常返回和失败响应对照规范；已有消费者时比较变更前后的版本，再由真实接口行为支撑结论。

来源：[OpenAPI 生成](https://github.com/wshobson/agents/blob/main/plugins/documentation-generation/skills/openapi-spec-generation/SKILL.md)、[oasdiff](https://github.com/oasdiff/oasdiff)。

## Operations compose

只用于已采用 Compose 的项目。核对服务名、实际镜像或版本、卷和启动依赖，区分容器正在运行与应该提供的业务已可用。改前确定保留的数据卷、健康端点和回滚目标。发布后从实际入口验证还可完成一个授权的关键读操作。

来源：[Docker Compose Skill](https://github.com/docker/skills/blob/main/skills/docker-compose-patterns/SKILL.md)。

## Testing playwright

先用具体用户角色和代表性输入写场景，再决定浏览器用例如何定位元素、等待就绪和断言结果。保留原有关键断言。用例失败时先区分产品行为错误、环境问题和用例已失效；调整断言或跳过需要说明原因和影响。

来源：[Playwright Test Agents](https://playwright.dev/docs/test-agents)。

## Testing tdd

从正常业务入口选一个可观察结果。先让新用例对所缺行为失败，再补一个最小增量并重跑它。为订单、库存、权限或重试加入确有风险的边界。优先断言公共接口和最终状态，内部重构后用例仍应能用。

来源：[Matt Pocock TDD](https://github.com/mattpocock/skills/blob/main/docs/engineering/tdd.md)。
