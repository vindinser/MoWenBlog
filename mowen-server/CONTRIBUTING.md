# 贡献指南 — mowen-server

## 1. 分支策略

- 主分支：`main`，仅用于发布与合并。
- 日常开发从 `main` 拉取功能分支，分支命名格式：`feat/xxx`、`fix/xxx`、`docs/xxx`、`refactor/xxx`。
- 禁止直接向 `main` 推送代码，所有变更必须通过 Pull Request 合并。

## 2. 开发环境准备

### 2.1 数据库初始化

```bash
# 登录 MySQL
mysql -u root -p

# 创建数据库
CREATE DATABASE IF NOT EXISTS mowen DEFAULT CHARACTER SET utf8mb4 DEFAULT COLLATE utf8mb4_unicode_ci;

# 导入初始化 SQL
mysql -u root -p mowen < mowen-server/sql/mowen.sql
```

### 2.2 配置修改

- 编辑 `poetry-web/src/main/resources/application.yml`
- 按实际环境修改：数据库用户名密码、邮箱 SMTP 授权码、七牛云 AK/SK
- 生产环境建议将敏感信息改为环境变量或外部配置中心注入，禁止提交真实密钥

### 2.3 启动服务

方式一：IDE 直接运行 `PoetryApplication`

方式二：命令行

```bash
cd mowen-server
mvn clean package -DskipTests
java -jar poetry-web/target/mowen-server.jar
```

默认端口：`9528`

访问：
- 博客前端：http://localhost:8090
- IM 前端：http://localhost:9529/im/

## 3. 开发流程

1. 拉取最新代码：
   ```bash
   git checkout main
   git pull origin main
   git checkout -b feat/your-feature-name
   ```
2. 确保数据库已初始化，服务可正常启动。
3. 按分层架构新增或修改代码：
   - Controller：新增接口或修改现有接口
   - Service：实现业务逻辑
   - Mapper：定义数据访问接口
   - XML：复杂 SQL 写在 `mapper/**/*Mapper.xml`
   - VO：新增请求/响应字段
4. 本地验证：
   - 接口返回是否符合 `PoetryResult<T>` 规范
   - 鉴权、异常、分页、逻辑删除是否正常
   - 若有前端依赖，同步验证前端页面

## 4. 代码规范

- 遵循 `CODING_STANDARDS.md` 中分层、命名、安全、缓存、日志等规范。
- 使用 Lombok 减少样板代码，但实体类需保持字段语义清晰。
- 复杂业务逻辑必须有注释说明，避免无意义的方法名。
- XML Mapper 中 SQL 需格式化，便于评审与维护。

## 5. 提交规范

- 使用语义化提交：`type(scope): description`
- 提交前确认：
  - 代码通过编译：`mvn clean compile`
  - 未提交 `target/`、`.idea/`、`*.iml`、本地配置文件
  - 变更文件符合项目分层规范

示例：
```
feat(article): 新增文章置顶功能
fix(user): 修复忘记密码时验证码校验不区分大小写问题
docs(api): 补充文章列表接口文档说明
refactor(comment): 抽取评论公共查询条件到 CommonQuery
```

## 6. Pull Request

1. 推送分支到远程：
   ```bash
   git push origin feat/your-feature-name
   ```
2. 在 GitHub/GitLab 发起 Pull Request，目标分支为 `main`。
3. PR 描述需包含：
   - 变更原因与目标
   - 涉及模块（文章/用户/IM/后台等）
   - 接口变更说明（若有）
   - 本地验证方式（接口测试、前端联调、数据库变更等）
   - 关联 Issue（如有）
4. 等待代码评审（Code Review），评审通过后由维护者合并。

## 7. 评审标准

- 是否遵循项目分层架构与命名规范
- SQL 语句是否存在性能风险（如全表扫描、未加索引）
- 是否影响现有接口兼容性（字段删除、返回结构变更）
- 缓存、事务、异常处理是否正确
- 是否引入安全风险（SQL 注入、未授权访问、敏感信息泄露）
- 是否有必要的数据迁移或回滚方案
- IM 模块变更是否影响 WebSocket 连接稳定性

## 8. 数据库变更规范

- 新增表或字段需同步更新 `mowen.sql` 初始化脚本。
- 表结构变更需考虑已有数据兼容性，禁止随意删除字段。
- 索引优化需评估对写入性能的影响，大数据表避免过多索引。
- 枚举值新增需在 `enums/` 中同步维护，禁止魔法值散落在业务代码中。

## 9. 问题反馈

- 提交 Issue 时请附上：接口路径、请求参数、响应结果、堆栈信息、复现步骤。
- 环境信息请注明 JDK 版本、MySQL 版本、操作系统。
- IM 相关问题请同时提供 WebSocket 连接日志与消息内容。

## 10. 注意事项

- 本仓库 `application.yml` 中硬编码了邮箱、数据库、七牛云密钥等敏感信息，当前为本地/开发配置，生产环境请勿直接使用。
- 新增定时任务需在 `ScheduleTask` 中统一管理，避免散落多个 `@Scheduled` 注解导致难以维护。
- 接口文档通过 SpringDoc 自动生成，接口变更时请同步更新注解说明。
