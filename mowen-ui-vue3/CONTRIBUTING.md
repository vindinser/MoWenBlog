# 贡献指南 — mowen-ui-vue3

## 分支策略

```
main                ← 稳定分支，仅接受 PR 合并
  │
  ├── dev           ← 开发分支，日常开发基于此分支
  │
  ├── feature/*     ← 功能分支，从 dev 切出，完成后 PR 回 dev
  │
  └── hotfix/*      ← 紧急修复，从 main 切出，同时合并回 main 和 dev
```

- `main` 分支保持稳定，每次发布从 `dev` 合并到 `main`。
- 功能开发从 `dev` 切出 `feature/xxx` 分支，完成后提交 PR 到 `dev`。
- 紧急修复从 `main` 切出 `hotfix/xxx` 分支，完成后同时合并到 `main` 和 `dev`。
- 分支命名：`feature/xxx`、`hotfix/xxx`、`bugfix/xxx`。

## 开发流程

### 1. 同步代码

```bash
git checkout dev
git pull origin dev
```

### 2. 创建功能分支

```bash
git checkout -b feature/article-search
```

### 3. 环境准备

```bash
cd mowen-ui-vue3
mise use          # 使用项目指定的 Node 22（.mise.toml 已配置）
npm install
```

- Node.js 版本：**Node 22 LTS**（通过 mise 管理，`.mise.toml` 已配置）
- 开发端口：`8091`（`vite.config.ts` 中配置，`host: 0.0.0.0` 支持局域网访问）
- 后端 API 地址：通过 `.env.development` 的 `VITE_API_TARGET` 配置（默认 `http://localhost:9528`）
- API 请求前缀：`.env.development` 的 `VITE_API_BASE_URL`（默认 `/api`，走 Vite proxy）

### 4. 开发

- 遵循 `CODING_STANDARDS.md` 中的编码规范（**必须使用分号**）。
- 开发过程中定期运行 `npm run lint` 检查代码风格。
- 新增页面组件时在 `router/admin.ts` 或 `router/blog.ts` 注册路由。
- 新增 API 时在 `src/api/admin/` 或 `src/api/blog/` 对应文件中添加。
- 需要按身份切换路径的接口（文章/评论列表等），在 API 函数内读取 `useAdminStore().isBoss` 动态选择 URL。
- 环境变量改动后需重启 dev server；代码改动支持 HMR 热更新。

### 5. 提交前检查

```bash
npm run lint       # 代码风格检查
npm run build      # 构建验证（TypeScript 编译 + Vite 构建）
```

- 确保 `npm run lint` 无错误无警告。
- 确保 `npm run build` 成功，TypeScript 类型检查通过。
- 确保新功能在开发环境（`npm run dev`）下正常运行。
- 手动验证页面交互（特别是后台管理的 CRUD 操作）。

### 6. 提交

```bash
git add .
git commit -m "feat(article): add search filter for article list"
```

提交信息格式：`type(scope): description`

| type | 说明 |
|---|---|
| `feat` | 新功能 |
| `fix` | 修复 bug |
| `docs` | 文档变更 |
| `style` | 代码格式（不影响功能） |
| `refactor` | 重构（不是新功能也不是修复） |
| `test` | 测试相关 |
| `chore` | 构建/工具/依赖变更 |

### 7. 推送与 PR

```bash
git push origin feature/article-search
```

在 GitHub 上创建 Pull Request：

- 目标分支：`dev`
- PR 标题格式：`type(scope): description`
- PR 描述中说明：改动内容、动机、测试方式。

### 8. Code Review

- PR 需要至少 1 人审查通过。
- 审查要点：代码风格、功能正确性、类型安全、性能影响、安全性。
- 审查意见在 PR 评论中讨论，修改后推送即可自动更新 PR。

### 9. 合并

- 审查通过后合并到 `dev` 分支。
- 合并方式：Squash and Merge（保持提交历史整洁）。

## 代码审查标准

| 维度 | 要求 |
|---|---|
| 编码规范 | 符合 `CODING_STANDARDS.md`，`npm run lint` 通过，语句以分号结尾 |
| TypeScript | 类型完整，无 `any` 滥用 |
| 功能正确性 | 功能按需求实现，边界情况已处理；API 路径与旧项目对齐 |
| 性能 | 无明显性能问题，路由懒加载，组件按需引入 |
| 安全性 | 无 XSS、无硬编码密钥、敏感数据加密传输 |
| 样式 | 无全局污染，使用 `:deep()` 深度选择器，布局无白边/遮挡 |
| 测试 | 关键逻辑有手动测试记录 |
| 文档 | 新增功能有注释，API 有类型定义 |

## 环境配置

### 开发环境

```bash
cd mowen-ui-vue3
mise use          # 使用项目指定的 Node 22（.mise.toml 已配置）
npm install
npm run dev
```

- 访问地址：`http://localhost:8091` 或 `http://<本机IP>:8091`（支持局域网）
- 后端 API：通过 `.env.development` 的 `VITE_API_TARGET` 代理转发（默认 `http://localhost:9528`）
- 热更新：已配置 HMR（`ws://localhost:8091`），修改代码自动更新

### 环境变量

| 文件 | 变量 | 默认值 | 说明 |
|---|---|---|---|
| `.env.development` | `VITE_API_TARGET` | `http://localhost:9528` | Vite proxy 转发目标（后端地址） |
| `.env.development` | `VITE_API_BASE_URL` | `/api` | axios 请求前缀 |
| `.env.production` | `VITE_API_BASE_URL` | `/api` | 生产环境请求前缀（走 Nginx 代理） |

- 改后端端口只需修改 `.env.development` 的 `VITE_API_TARGET` 一处。
- 本地覆盖变量可创建 `.env.local`（不提交）。

### 生产构建

```bash
npm run build
```

- 构建产物：`dist/`
- 部署时需配置 Nginx 反向代理，将 `/api` 转发到后端服务。

## 常见问题

### Q: 修改代码后没有热更新？

A: 确认 `vite.config.ts` 中 `server.hmr` 配置正确（`protocol: 'ws'`、`host: 'localhost'`、`port: 8091`）。使用 `host: '0.0.0.0'` 访问 IP 时，HMR 需要显式配置。修改 `vite.config.ts` 后需重启 dev server。

### Q: 接口返回 404？

A: 核对 API 路径是否与旧项目一致。注意站长/管理员需要区分身份的接口（文章列表、评论列表、留言列表）必须按 `isBoss` 动态选择 `/boss/` 或 `/user/` 路径。

### Q: 登录后访问接口被重定向到登录页？

A: 检查请求拦截器是否正确注入 Token。后台接口（`/admin/*`）以及管理员登录后（无 `userToken` 时）应使用 `adminToken`。响应拦截器仅在 JSON 响应 `code === 300` 时才触发登出。

### Q: Element Plus 图标导入报错？

A: 确认图标名称存在于 `@element-plus/icons-vue` 导出列表中。例如 `BankCard` 不存在，应使用 `Wallet`。可通过 `node -e "console.log(Object.keys(require('@element-plus/icons-vue')))"` 查看可用图标。

### Q: 页面有白边或菜单被内容覆盖？

A: 确认 `App.vue` 中有全局样式重置（`* { margin: 0; padding: 0; box-sizing: border-box }`），`.admin-sidebar` 有 `z-index: 100`，`.admin-content-box` 有正确的 `left: 130px; top: 70px` 定位。

### Q: 旧项目和新项目如何共存？

A: 旧项目 `mowen-ui/`（Vue 2）、`mowen-im-ui/`、`mowen-server/` 保留不动，新项目 `mowen-ui-vue3/` 独立开发部署。通过 Nginx 配置切换流量。**禁止删除或替换旧代码**。
