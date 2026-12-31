# 编码规范 — mowen-ui

## 1. 代码风格

### 1.1 ESLint 与代码检查

- 使用 `@vue/eslint-config-standard` 作为 ESLint 继承配置。
- 所有文件必须通过 `npm run lint` 检查，提交前不得保留 ESLint 错误或警告。
- 单文件组件（SFC）按 `<template>`、`<script>`、`<style scoped>` 顺序组织。
- 组件文件名使用 PascalCase，例如：`MyFooter.vue`、`ArticleList.vue`。
- 工具/常量/请求文件使用 camelCase，例如：`request.js`、`constant.js`。

### 1.2 Vue 风格指南

- 组件数据必须使用 `function` 返回对象，禁止直接返回共享对象。
- `props` 必须声明类型，复杂对象使用 `type: Object` 并配合 `required` / `default`。
- 事件名使用 kebab-case 在模板中触发，`$emit` 时同样使用 kebab-case 以保持一致性。
- 合理使用 `computed` 缓存派生状态，避免模板内复杂表达式。
- 方法名使用 camelCase，优先使用 `async/await` 替代 Promise 链式调用。

### 1.3 模板规范

- 保持模板简洁，复杂逻辑下沉到 `methods` / `computed`。
- Element UI 组件优先使用具名插槽，避免过深嵌套。
- 条件渲染优先使用 `v-if` / `v-else` / `v-else-if`；高频切换使用 `v-show`。
- 列表渲染使用 `:key`，推荐使用唯一业务 ID 而非索引。

## 2. 目录组织

### 2.1 components/

- `index.vue`、`article.vue`、`sort.vue` 等：页面级组件，对应路由。
- `admin/`：后台管理页面统一放在该目录下。
- `comment/`：评论相关子组件独立成目录。
- `common/`：全局通用组件，例如分页 `proPage.vue`、按钮 `proButton.vue`、上传 `uploadPicture.vue`。
- 新增页面级组件时，应在 `router/index.js` 同步注册路由。

### 2.2 utils/

- `request.js`：Axios 实例与拦截器，封装 `post`、`get`、`upload`、`uploadQiniu` 方法。
- `constant.js`：集中管理 `baseURL`、页面外部跳转地址、WebSocket 配置、主题色等。
- `common.js`：日期格式化、本地存储封装、防抖节流等通用函数。
- 纯函数优先，避免在工具方法内修改外部状态。

### 2.3 store/

- 按功能拆分模块：用户态、文章、评论、后台管理状态等。
- mutation 必须保持同步，异步逻辑放在 action 内。
- 使用 `mapState` / `mapMutations` / `mapActions` 简化组件内引用。

### 2.4 core/

- 应用级核心模块（非组件、非工具的基础设施），如 `copyright.js`（控制台签名）、`watermark.js`（全局水印）。
- 模块为纯 JS，注册副作用在 `main.js` 显式调用或引入。

### 2.5 scripts/

- 构建辅助脚本（webpack 插件、配置探测），被 `vue.config.js` require。
- **必须使用 `scripts/` 目录**：根 `.gitignore` 的 NetBeans 段忽略 `build/`，同名文件不会被 git 跟踪。
- 终端打印由 `buildPrint.js` 的 DevBannerPlugin（dev 首编 banner + 重编进度行）/ BuildBannerPlugin（build 完成横幅）接管，替代 vue-cli 默认的重复输出。

### 2.6 assets/

- 图片资源按页面或功能拆分文件夹。
- 全局样式放在 `assets/css/`，页面级样式写在组件 `<style scoped>` 中。
- 字体、图标统一在 `assets/` 管理，禁止散落在组件目录下。

## 3. API 与请求规范

- 所有请求必须通过 `utils/request.js` 发送，禁止在组件内直接 `axios`。
- 接口地址不硬编码，需从 `utils/constant.js` 读取。
- 请求参数与响应数据使用 VO / DTO 结构，禁止在前端做过多业务推断。
- 接口报错统一通过拦截器处理；页面级特殊错误处理可在 `catch` 内补充。
- 图片上传使用 `upload` 方法；七牛直传使用 `uploadQiniu` 方法。

## 4. 状态与路由规范

- 路由鉴权在 `router/index.js` 的全局前置守卫统一处理。
- `localStorage` 中 `userToken`、`adminToken` 由拦截器和路由守卫协同维护。
- 页面切换默认回到顶部：`scrollBehavior({x: 0, y: 0})` 已配置，新增路由无需重复设置。
- 路由懒加载使用 `() => import('...')`，已有项目统一采用该方式。

## 5. 安全规范

- 接口敏感字段通过 `CryptoJS` 加密传输时，密钥统一配置在 `constant.js`。
- 富文本内容使用 `DOMPurify` 过滤，防止 XSS。
- 管理员接口必须携带 `adminToken`，提交时显式传 `isAdmin = true`。

## 6. Git 与提交规范

- 提交信息格式：`type(scope): description`
  - type：`feat`、`fix`、`docs`、`style`、`refactor`、`test`、`chore`
  - scope：`article`、`admin`、`comment`、`router`、`store` 等
- 禁止提交 `node_modules/`、`dist/`、`.env`、本地配置文件。
- 单次提交保持原子性，一个提交只做一类变更。

## 7. 性能与构建规范

- 新增依赖需评估体积，避免引入超大库。
- 图片资源优先压缩后上传，减小构建包体积。
- `gzip` 已开启，后端或 CDN 需正确配置 `Content-Encoding: gzip`。
- 生产关闭 sourceMap，禁止随意打开。
- 后台样式隔离走 `assets/css/admin.css`（仅后台布局加载）+ `--admin-*` 令牌前缀，禁止与前台 `color.css` 变量混用。
- 终端打印统一由 `scripts/buildPrint.js` 插件接管；禁止在业务代码里散写 `console.log`（仅 `core/copyright.js` 允许，并带 `/* eslint-disable no-console */`）。
- 新增 sys_config 配置项（后台可配的键值）命名以 `admin*` 为前缀（如 `adminWatermarkText`、`adminLoginBgImages`），避免与既有配置键冲突。
