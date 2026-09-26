# 贡献指南 — mowen-ui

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
4. 确保页面在 http://localhost:8090 可正常运行，重点检查：
   - 新增页面路由是否可访问
   - 登录/鉴权逻辑是否正常
   - 管理员页面是否受路由守卫保护
   - 图片上传与七牛回传是否正常

## 3. 代码检查

```bash
npm run lint
```

- 修复所有 ESLint 报错与警告。
- 代码风格遵循 `CODING_STANDARDS.md`。

## 4. 提交规范

- 使用语义化提交：`type(scope): description`
- 提交前确认：
  - 变更最小化，不提交无关文件
  - 未提交 `node_modules/`、`dist/`、`.env` 等目录
  - 本地 `npm run dev` 与 `npm run lint` 均通过

示例：
```
feat(article): 文章详情页新增目录导航
fix(admin): 修复后台文章列表分页参数丢失问题
docs(readme): 更新快速开始说明
```

## 5. Pull Request

1. 推送分支到远程：
   ```bash
   git push origin feat/your-feature-name
   ```
2. 在 GitHub/GitLab 发起 Pull Request，目标分支为 `main`。
3. PR 描述需包含：
   - 变更原因与目标
   - 涉及页面或功能点
   - 本地验证截图或录屏（UI 变更必须提供）
   - 关联 Issue（如有）
4. 等待代码评审（Code Review），评审通过后由维护者合并。

## 6. 评审标准

- 是否遵循项目编码规范
- 是否影响现有功能（回归风险）
- 是否有冗余代码或未使用依赖
- 是否有安全问题（XSS、敏感信息泄露、接口鉴权）
- 是否有必要的前端测试覆盖

## 7. 问题反馈

- 提交 Issue 时请附上：浏览器版本、控制台错误、复现步骤、截图。
- 环境信息请注明操作系统与 Node 版本。

## 8. 注意事项

- 本仓库不包含后端配置，`application.yml` 等文件属于 `mowen-server` 范畴，禁止在本项目中修改或提交。
- 若改动涉及登录态、接口鉴权，请确保与 `mowen-im-ui` 的调用方式保持一致。
