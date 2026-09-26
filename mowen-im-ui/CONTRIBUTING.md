# 贡献指南 — mowen-im-ui

## 1. 分支策略

- 主分支：`main`，仅用于发布与合并。
- 日常开发从 `main` 拉取功能分支，分支命名格式：`feat/xxx`、`fix/xxx`、`docs/xxx`。
- 禁止直接向 `main` 推送代码，所有变更必须通过 Pull Request 合并。

## 2. 开发流程

1. 拉取最新代码：
   ```bash
   git checkout main
   git pull origin main
   git checkout -b feat/your-feature-name
   ```
2. 安装依赖：
   ```bash
   npm install
   ```
3. 本地开发：
   ```bash
   npm run dev
   ```
4. 确保页面在 http://localhost:9529/im/ 可正常运行，重点检查：
   - 聊天窗口是否正常建立 WebSocket 连接
   - 消息发送/接收是否正常
   - 好友/群组列表加载是否正常
   - 未登录时是否被路由守卫拦截并正确跳转
   - 图片上传与七牛回传是否正常

## 3. 依赖项目说明

- 本前端依赖 `mowen-ui` 提供的登录态（`userToken`），开发时请先确保博客前端可正常登录。
- 本前端依赖 `mowen-server` 的 REST API 与 WebSocket 服务，后端未启动时界面将无法获取数据。

## 4. 代码检查

```bash
npm run lint
```

- 修复所有 ESLint 报错与警告。
- 代码风格遵循 `CODING_STANDARDS.md`。

## 5. 提交规范

- 使用语义化提交：`type(scope): description`
- 提交前确认：
  - 变更最小化，不提交无关文件
  - 未提交 `node_modules/`、`dist/`、`.env` 等目录
  - 本地 `npm run dev` 与 `npm run lint` 均通过

示例：
```
feat(chat): 新增群聊消息撤回功能
fix(websocket): 修复断线重连后未恢复消息订阅的问题
docs(readme): 补充生产环境部署说明
```

## 6. Pull Request

1. 推送分支到远程：
   ```bash
   git push origin feat/your-feature-name
   ```
2. 在 GitHub/GitLab 发起 Pull Request，目标分支为 `main`。
3. PR 描述需包含：
   - 变更原因与目标
   - 涉及功能点（聊天/好友/群组/树洞等）
   - 本地验证方式与截图/录屏（UI 变更必须提供）
   - 关联 Issue（如有）
4. 等待代码评审（Code Review），评审通过后由维护者合并。

## 7. 评审标准

- 是否遵循项目编码规范，尤其是 Vue 3 Composition API 使用方式
- WebSocket 连接/重连/消息处理是否正确
- 是否影响现有聊天流程（消息丢失、重复发送、状态不一致）
- 是否有冗余代码或未使用依赖
- 是否有安全问题（消息注入、敏感信息泄露、未授权操作）
- 是否有必要的交互反馈（发送中、失败提示、重连提示）

## 8. 问题反馈

- 提交 Issue 时请附上：浏览器版本、控制台错误、WebSocket 连接状态、复现步骤、截图。
- 环境信息请注明操作系统与 Node 版本。
- IM 相关问题请同时说明后端日志是否有异常输出。

## 9. 注意事项

- 本仓库不包含登录页面，若改动涉及鉴权逻辑，请同时确认 `mowen-ui` 的登录流程兼容。
- WebSocket 地址与 API 地址统一在 `utils/constant.js` 配置，禁止硬编码到业务组件。
- 生产环境部署需确保 Nginx 正确转发 `/im/` 路径与 WebSocket 连接。
