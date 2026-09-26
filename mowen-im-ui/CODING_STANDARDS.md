# 编码规范 — mowen-im-ui

## 1. 代码风格

### 1.1 ESLint 与代码检查

- 使用 `@vue/eslint-config-standard` 作为 ESLint 继承配置。
- 所有文件必须通过 `npm run lint` 检查，提交前不得保留 ESLint 错误或警告。
- 单文件组件（SFC）按 `<template>`、`<script>`、`<style scoped>` 顺序组织。
- 优先使用 Vue 3 Composition API（推荐 `<script setup>` 语法）编写新组件。

### 1.2 Vue 3 风格指南

- 优先使用 Composition API，逻辑复用通过 `hooks/` 目录实现。
- `ref`、`reactive` 按用途区分：基础类型用 `ref`，对象/数组用 `reactive`。
- 组件通信优先使用 `defineProps` / `defineEmits`，避免过度依赖 `provide/inject`。
- 生命周期钩子按需引入，避免在 `setup` 中写过多串行逻辑。
- 异步逻辑优先使用 `async/await`，复杂异步流程可封装到 `hooks/`。

### 1.3 模板规范

- 保持模板简洁，复杂逻辑下沉到 `<script>` 中。
- Element Plus / Naive UI 组件优先使用官方命名与插槽。
- 列表渲染必须绑定 `:key`，推荐使用唯一业务 ID。
- 条件渲染合理使用 `v-if` / `v-show`，高频切换场景优先 `v-show`。

## 2. 目录组织

### 2.1 components/

- `index.vue`：聊天主入口。
- `common/`：聊天窗口、表情、评论框、群信息、树洞、上传等通用组件。
- 新增聊天类型或功能组件时，应在 `index.vue` 中注册并在状态管理里控制显隐。

### 2.2 hooks/

- 存放可复用的 Composition API 逻辑，例如：WebSocket 连接管理、消息滚动、未读计数。
- 命名以 `use` 开头，例如 `useChat.js`、`useWebSocket.js`。
- 保持职责单一，单个 hook 不超过 200 行为宜。

### 2.3 utils/

- `request.js`：Axios 封装，处理 token 注入与统一错误处理。
- `constant.js`：集中管理 `baseURL`、WebSocket 地址、主题色、外部 API。
- `im.js`：IM 业务方法，如发送消息、获取历史记录、好友/群组操作。
- `tiows.js`：WebSocket 连接管理、心跳、重连、消息分发。
- `ajaxUpload.js`：图片上传封装，支持进度回调。
- `common.js`：日期格式化、本地存储、字符串处理等纯函数。

### 2.4 store/

- 按功能拆分：聊天消息、当前会话、好友列表、群组列表、用户信息等。
- mutation 保持同步，异步请求放在 action。
- 复杂状态派生使用 getter 缓存。

## 3. WebSocket 与 IM 规范

- WebSocket 地址统一从 `constant.js` 读取，禁止硬编码。
- 消息发送/接收通过 `im.js` 统一封装，组件不直接操作 WebSocket 实例。
- 重连、心跳、异常断开等逻辑集中在 `tiows.js` 处理。
- 消息体字段与后端 `ImMessage`、`ImEnum` 保持一致。
- 敏感操作（如删除好友、解散群）必须二次确认。

## 4. 状态与路由规范

- 路由守卫在 `router/index.js` 统一处理，未登录跳转到博客前端登录页。
- 聊天窗口滚动、未读红点等状态优先放 Vuex，避免组件间 props / event 多层传递。
- 消息列表优先使用计算属性过滤，避免直接修改 prop。

## 5. 安全规范

- 接口鉴权通过 `userToken` 统一携带。
- 图片上传与内容发送需做格式校验，避免恶意文件上传。
- 富文本/表情内容注意长度限制，防止消息体积过大。

## 6. Git 与提交规范

- 提交信息格式：`type(scope): description`
  - type：`feat`、`fix`、`docs`、`style`、`refactor`、`test`、`chore`
  - scope：`chat`、`friend`、`group`、`websocket`、`router`、`store` 等
- 禁止提交 `node_modules/`、`dist/`、`.env`、本地配置文件。
- 单次提交保持原子性，一个提交只做一类变更。

## 7. 性能与构建规范

- 消息列表虚拟滚动优先于直接渲染长列表。
- 图片使用懒加载，减少首屏内存占用。
- 表情面板按需加载，避免一次性渲染上千个 DOM 节点。
- `publicPath: '/im/'` 保持不变，生产部署需配合 Nginx 子路径配置。
