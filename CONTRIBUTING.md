# CONTRIBUTING.md

感谢你对 MOWEN 项目的关注！本文档说明如何参与贡献。

---

## 开发流程

### 1. 准备环境

- Node.js 20+
- Java 8+
- MySQL 5.7+
- Maven 3.6+

### 2. 克隆与启动

`ash
# 克隆仓库
git clone <repo-url>
cd MoWen

# 启动后端
cd mowen-server
mvn clean package -DskipTests
java -jar poetry-web/target/mowen-server.jar

# 启动博客前端
cd mowen-ui
npm install
npm run dev

# 启动聊天室前端（可选）
cd mowen-im-ui
npm install
npm run dev
`

### 3. 创建分支

`ash
git checkout -b feature/your-feature
# 或
git checkout -b fix/your-bugfix
`

分支命名规范：
- `feature/` - 新功能
- `fix/` - Bug 修复
- `docs/` - 文档更新
- `refactor/` - 代码重构

### 4. 提交代码

`ash
git add .
git commit -m "feat: 添加xxx功能"
git push origin feature/your-feature
`

---

## 提交规范

使用语义化提交信息：

| 前缀 | 说明 | 示例 |
|------|------|------|
| `feat:` | 新功能 | `feat: 添加文章置顶功能` |
| `fix:` | Bug 修复 | `fix: 修复登录验证码过期问题` |
| `docs:` | 文档 | `docs: 更新 README` |
| `style:` | 代码格式 | `style: 格式化代码` |
| `refactor:` | 重构 | `refactor: 重构用户服务` |
| `test:` | 测试 | `test: 添加单元测试` |
| `chore:` | 构建/工具 | `chore: 更新依赖` |

---

## 代码规范

详见 [CODING_STANDARDS.md](CODING_STANDARDS.md)

### 快速检查清单

**前端**：
- [ ] 组件文件使用 camelCase 命名
- [ ] 使用 `<style scoped>`
- [ ] Props 使用对象语法定义
- [ ] 事件命名使用 camelCase

**后端**：
- [ ] Controller 使用 `@RestController`
- [ ] 所有接口返回 `PoetryResult<T>`
- [ ] 异常通过全局处理器捕获
- [ ] 实体类使用 `@Data` + `@EqualsAndHashCode`

---

## Pull Request 流程

1. 确保代码能正常启动
2. 运行前端 lint：`npm run lint`
3. 推送分支并创建 PR
4. 填写 PR 描述，说明改动内容
5. 等待代码审查

---

## 问题反馈

- 使用 Issue 提交 Bug 或功能建议
- 描述清楚复现步骤和环境信息
- 包含相关日志或截图

---

## 注意事项

- 不要提交敏感信息（密码、密钥等）
- 不要提交 `node_modules/`、`target/`、`dist/` 等构建产物
- 保持向后兼容，避免破坏性修改
- 新增功能请补充相应文档
