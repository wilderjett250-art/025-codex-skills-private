# 前端开发

## 必读规则

- 把设计里的目标动作在实际视口走一遍。重复录入时看焦点、输入保留和慢响应，记录一次[对照结果](../../references/experience.md#交付判断)，再将确认可用的组件扩展到其他页面。
- 从仓库确认真实框架、版本、页面入口和构建产物。复用现有组件、状态模式和 API 约定。与后端对齐字段、权限、状态与错误语义。
- 依据 UI 交接实现主路径及相关加载、无数据、失败和重试状态。只在后端达到约定的业务成功条件后显示成功。
- 在当前目标运行环境核对变更；小程序区分源码、编译产物、开发者工具和真机结果。

## 可选模板

需要把运行位置、构建或联调状态交给下游时，用 [前端交接模板](../../templates/phase-handoff.md#frontend)。

## 按需参考

- Vue、React/Next.js、微信小程序分别用 [vue-engineering](../../../vue-engineering/SKILL.md)、[react-engineering](../../../react-engineering/SKILL.md)、[nextjs-engineering](../../../nextjs-engineering/SKILL.md) 或 [wechat-miniprogram-engineering](../../../wechat-miniprogram-engineering/SKILL.md)。
- Vue 状态异常或升级时读 [Vue 按现象排查与升级](../../references/methods.md#frontend-vue)。小程序先分清原生、uni-app、uni-app x，再按需读 [跨端构建边界](../../references/methods.md#frontend-cross-platform)。
- 浏览器有请求、控制台或渲染异常时读 [Web 工具](../../../../../skills/tool-session-optimizer/references/web-development.md)。按设计图实现优先用库中已有对应专项。

## 交给下一步

给测试可运行入口、目标端、支持状态和已核对的行为。给后端复现有差异的请求、期望响应和实际响应。交付部署时注明源码与实际构建产物的对应关系。
