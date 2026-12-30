# 编码规范 — mowen-ui-vue3

## 1. 代码风格

### 1.1 格式约定

- **必须使用分号**：每条语句以 `;` 结尾，禁止依赖 ASI（自动分号插入）。
- 使用 ESLint + `@typescript-eslint` + `eslint-plugin-vue` 作为代码检查配置。
- 所有文件必须通过 `npm run lint` 检查，提交前不得保留 ESLint 错误或警告。
- 使用 Prettier 统一代码格式化风格（单引号、2 空格缩进、分号、行宽 100）。
- 单文件组件（SFC）按 `<template>`、`<script setup lang="ts">`、`<style scoped>` 顺序组织。
- 组件文件名使用 PascalCase，例如：`AdminLayout.vue`、`ArticleListPage.vue`。
- 工具/常量/请求文件使用 camelCase，例如：`request.ts`、`constant.ts`。
- 文件编码统一使用 UTF-8（无 BOM）。

### 1.2 Vue 3 风格指南

- 优先使用 Composition API + `<script setup>` 语法编写组件。
- 逻辑复用通过 `composables/` 目录实现，命名以 `use` 开头，例如：`useAdminList.ts`。
- `ref` / `reactive` 按用途区分：基础类型用 `ref`，对象/数组用 `reactive`。
- 组件通信优先使用 `defineProps` / `defineEmits`，避免过度依赖 `provide/inject`。
- 异步逻辑优先使用 `async/await`，复杂异步流程可封装到 composables。
- `computed` 缓存派生状态，避免模板内复杂表达式。
- `watch` 用于副作用监听，`computed` 用于派生状态，不要混用。
- `onMounted` 替代旧的 `created()` / `mounted()` 生命周期。

### 1.3 模板规范

- 保持模板简洁，复杂逻辑下沉到 `<script setup>` 中。
- Element Plus 组件优先使用具名插槽（`#default`、`#footer`、`#prepend` 等），避免过深嵌套。
- 条件渲染优先使用 `v-if` / `v-else` / `v-else-if`；高频切换使用 `v-show`。
- 列表渲染使用 `:key`，推荐使用唯一业务 ID 而非索引。
- 表格列使用 `<template #default="{ row }">` 获取行数据，不要使用旧的 `slot-scope` 语法。
- 模板中的事件处理使用 `@click` / `@change`，不要使用旧的 `@click.native`。

## 2. TypeScript 规范

### 2.1 类型定义

- 新代码必须使用 TypeScript，渐进式引入。
- API 请求参数和响应数据使用 `interface` / `type` 定义类型。
- 组件 Props 使用 `defineProps<T>()` 泛型形式声明类型。
- 避免滥用 `any`；确需使用时，在注释中说明原因。
- 工具函数返回值必须有明确的类型声明。
- 可选字段使用 `?` 而非 `as any`。

### 2.2 类型文件组织

```
src/types/
├── api.d.ts          # API 请求/响应类型
├── models.d.ts       # 数据模型类型
└── common.d.ts       # 通用类型（分页、响应等）
```

### 2.3 命名规范

| 类型 | 命名规则 | 示例 |
|---|---|---|
| 接口 | PascalCase | `ArticleVO`、`UserQuery` |
| 类型别名 | PascalCase | `AdminInfo` |
| 枚举 | PascalCase | `ViewType` |
| 函数 | camelCase | `getArticleById` |
| 常量 | UPPER_SNAKE_CASE | `MAX_RETRY_COUNT` |
| 变量 | camelCase | `articleList` |
| 组件文件 | PascalCase | `AdminLayout.vue` |
| 工具文件 | camelCase | `request.ts` |

## 3. 目录组织

### 3.1 components/

- `pages/`：博客前台页面级组件，对应路由（Phase 1 后续迁移）。
- `admin/`：后台管理页面，按功能分子目录：
  - `layout/`：布局壳、顶部栏、侧边栏
  - `login/`：管理员登录页
  - `welcome/`、`dashboard/`：欢迎页、数据看板
  - `webEdit/`、`user/`、`article/`、`sort/`、`config/`、`comment/`、`treeHole/`、`resource/`、`love/`：各业务模块
- `common/`：全局通用组件。
- `comment/`：评论相关子组件。
- 新增页面级组件时，应在 `router/admin.ts` 或 `router/blog.ts` 同步注册路由。

### 3.2 composables/

- 存放可复用的 Composition API 逻辑，命名以 `use` 开头。
- 保持职责单一，单个 composable 不超过 200 行为宜。

### 3.3 utils/

- `request.ts`：Axios 实例与拦截器，导出 `get`、`post`、`upload`、`uploadQiniu` 方法。
- `constant.ts`：非 URL 常量（加密密钥、颜色列表、host 等）。
- `common.ts`：通用工具函数（`isEmpty`、`isMobile` 等纯函数）。
- `crypto.ts`：AES 加解密函数。
- 纯函数优先，避免在工具方法内修改外部状态。
- **URL 配置不放在 `constant.ts`**，统一由 `.env` 环境变量管理（见第 4 节）。

### 3.4 stores/

- 按功能拆分 Pinia stores：`admin.ts`、`user.ts`、`sysConfig.ts`、`webInfo.ts`。
- 使用 Setup Store 语法（`defineStore('name', () => { ... })`）。
- `localStorage` 持久化在 store 内部处理，不散落在组件中。
- Store 内部调用 API 函数（如 `adminLogin`）而非直接调用 `request` 方法。

### 3.5 api/

- 按业务模块拆分 API 文件：`admin/auth.ts`、`admin/article.ts`、`admin/user.ts` 等。
- 每个 API 函数有明确的参数和返回类型。
- API 函数只负责发请求，不处理业务逻辑。
- 需要按身份切换路径的接口（如文章/评论列表），在 API 函数内读取 `useAdminStore().isBoss` 动态选择 URL。

## 4. API 与请求规范

### 4.1 环境变量配置

URL 配置统一由 `.env` 文件管理，**不硬编码**：

| 文件 | 变量 | 用途 |
|---|---|---|
| `.env.development` | `VITE_API_TARGET` | 后端地址（Vite proxy 转发目标） |
| `.env.development` | `VITE_API_BASE_URL` | axios baseURL（开发环境 `/api`） |
| `.env.production` | `VITE_API_BASE_URL` | axios baseURL（生产环境 `/api`，走 Nginx 代理） |

- `vite.config.ts` 读取 `VITE_API_TARGET` 作为 proxy 转发目标。
- `request.ts` 读取 `VITE_API_BASE_URL` 作为 axios baseURL。
- 改后端端口只改 `.env.development` 一处。
- `.env.local` / `.env.*.local` 不提交（已在 `.gitignore`）。

### 4.2 请求封装

- 所有请求必须通过 `utils/request.ts` 发送，禁止在组件内直接 `axios`。
- 拦截器自动注入 Token：
  - `/admin/*`、`/user/login`、`/user/logout`、或仅有 `adminToken` 时 → 用 `adminToken`
  - 其余 → 用 `userToken`
- 响应拦截器：只有 `typeof data === 'object' && data.code === 300` 时才清除登录态并跳转 `/admin/login`，避免非 JSON 响应误判。
- 响应返回完整 API body `{ code, message, data }`，组件取 `res.data`。
- 网络错误（4xx/5xx）不自动登出，由组件 `catch` 处理。
- 图片上传使用 `upload`；七牛直传使用 `uploadQiniu`。
- 管理员登录使用 `application/x-www-form-urlencoded`（`post` 函数检测到该 Content-Type 时自动用 `URLSearchParams` 序列化）。

### 4.3 接口路径

- 后台接口路径以 `/admin/` 开头，前台接口路径不以 `/admin/` 开头。
- 身份区分接口（站长/管理员）在 API 函数内按 `isBoss` 动态选择路径：
  - 文章：`/admin/article/boss/list` 或 `/admin/article/user/list`
  - 评论：`/admin/comment/boss/list` 或 `/admin/comment/user/list`
  - 留言：`/admin/treeHole/boss/list`

## 5. 状态与路由规范

- 路由鉴权在 `router/index.ts` 的全局前置守卫统一处理。
- 守卫直接读取 `localStorage.getItem('adminToken')`，不依赖 Pinia store 初始化时序。
- `localStorage` 中 `userToken`、`adminToken` 由拦截器和路由守卫协同维护。
- Pinia store 负责管理登录态，`localStorage` 作为持久化方案。
- 路由懒加载使用 `() => import('...')`，所有页面路由统一采用该方式。
- 根路径 `/` 重定向到 `/admin/welcome`；未匹配路径重定向到 `/admin/welcome`。
- 页面切换默认回到顶部。

## 6. Element Plus 规范

### 6.1 组件使用

- 对话框使用 `v-model` 控制显隐，不要使用旧的 `:visible.sync`。
- 表格列使用 `<template #default="{ row }">` 获取行数据。
- 插槽使用 `<template #slotName>` 语法，不要使用 `slot="slotName"`。
- 单选按钮使用 `:value` 属性，不要使用 `:label`（Element Plus 变更）。
- 图标使用 `<el-icon><IconName /></el-icon>` 语法，从 `@element-plus/icons-vue` 导入。
- **图标名称必须校验存在性**（如 `BankCard` 不存在，用 `Wallet` 替代），导入前确认 `@element-plus/icons-vue` 导出列表。
- 消息提示使用 `ElMessage`，确认框使用 `ElMessageBox`，需显式导入。
- `el-tag` 不需要 `disable-transitions` 属性（Element Plus 已移除）。

### 6.2 全局注册

- Element Plus 在 `main.ts` 中通过 `app.use(ElementPlus)` 全局注册。
- 图标在 `main.ts` 中循环注册所有图标组件。
- 按需引入优先，减少打包体积。

## 7. 样式规范

- 全局样式在 `App.vue` 中通过 `* { margin: 0; padding: 0; box-sizing: border-box }` 重置，配合 `html, body, #app { height: 100%; overflow: hidden }` 消除白边。
- 页面级样式写在组件 `<style scoped>` 中。
- 深度选择器使用 `:deep(...)`，禁止使用旧的 `>>>`。
- 后台布局：`.admin-header` 固定高度 70px；`.admin-sidebar` 使用 `position: absolute; top: 70px; z-index: 100`；`.admin-content-box` 使用 `position: absolute; left: 130px; top: 70px`。
- 响应式断点：`@media screen and (max-width: 550px)` 和 `@media (max-width: 800px)`。

## 8. 安全规范

- 接口敏感字段通过 `CryptoJS` 加密传输时，密钥统一配置在 `constant.ts`。
- 富文本内容使用 `DOMPurify` 过滤，防止 XSS。
- 管理员接口必须携带 `adminToken`，由请求拦截器自动注入。
- 用户接口必须携带 `userToken`，由请求拦截器自动注入。
- 禁止在前端代码中硬编码密钥、密码等敏感信息。

## 9. Git 与提交规范

- 提交信息格式：`type(scope): description`
  - type：`feat`、`fix`、`docs`、`style`、`refactor`、`test`、`chore`
  - scope：`article`、`admin`、`comment`、`router`、`store`、`api` 等
- 禁止提交 `node_modules/`、`dist/`、`.env.local`、`.mise.toml`、本地配置文件。
- 单次提交保持原子性，一个提交只做一类变更。
- 提交前运行 `npm run lint` 确保代码风格一致。

## 10. 性能与构建规范

- Node.js 版本统一使用 **22 LTS**（通过 mise 管理，`.mise.toml` 已配置），禁止使用非 LTS 版本。
- 新增依赖需评估体积，避免引入超大库。
- 图片资源优先压缩后上传，减小构建包体积。
- Vite 生产构建已配置 `manualChunks` 分离 `element-plus` 和 `vendor`。
- 生产关闭 sourceMap（`sourcemap: false`），禁止随意打开。
- 路由级懒加载确保首屏只加载必要代码。
- 开发环境配置 HMR（`ws://localhost:8091`），确保 `host: '0.0.0.0'` 时热更新可用。
