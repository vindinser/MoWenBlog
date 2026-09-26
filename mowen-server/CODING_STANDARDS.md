# 编码规范 — mowen-server

## 1. 语言与构建规范

- 使用 Java 8 语法与 API。
- Maven 多模块结构，依赖版本统一在父 `pom.xml` 的 `<properties>` 中管理。
- 构建产物为可执行 jar，禁止将依赖包单独部署到容器。
- 新增第三方依赖需评估版本兼容性，优先使用项目已引入的版本。

## 2. 分层架构规范

### 2.1 Controller 层

- 使用 `@RestController`，请求路径统一小写复数，例如 `/article`、`/user`、`/comment`。
- 方法名使用动词开头，例如 `saveArticle`、`listArticle`、`deleteArticle`。
- 参数校验使用 `@Validated` + JSR-380 注解（如 `@NotBlank`、`@NotNull`）。
- 鉴权通过 `@LoginCheck` 注解实现，无需在方法内手动判断。
- 返回统一使用 `PoetryResult<T>`，禁止直接返回业务对象。
- 复杂查询接受 `BaseRequestVO` 分页/筛选参数。

### 2.2 Service 层

- 接口命名：`XxxService`，实现命名：`XxxServiceImpl`。
- 业务逻辑集中在 Service，禁止将业务代码写在 Controller。
- 事务默认配置在 Service 实现类上（`@Transactional`）。
- 更新操作后需清理相关缓存 key（`PoetryCache.remove`）。
- 涉及外部调用（邮件、七牛）需做异常隔离，避免主流程失败。

### 2.3 DAO 层

- Mapper 接口继承 `BaseMapper<Entity>`，由 MyBatis-Plus 提供基础 CRUD。
- 自定义复杂 SQL 使用 XML Mapper 实现，文件路径遵循 `mapper/**/*Mapper.xml`。
- XML Mapper 中 `resultMap` 与实体字段保持映射一致，避免使用 `*` 通配。
- 禁止在 Mapper 内写业务逻辑。

### 2.4 Entity / VO

- `entity`：数据库实体类，使用 `@TableName`、`@TableId` 等 MyBatis-Plus 注解。
- `vo`：请求/响应 DTO，字段命名与服务端交互保持一致，避免暴露实体内部字段。
- 实体类使用 Lombok 注解（`@Data`、`@EqualsAndHashCode`、`@ToString`），避免手写 getter/setter。

## 3. 命名规范

| 类型 | 命名示例 | 说明 |
| --- | --- | --- |
| Controller | `ArticleController` | 名词 + Controller |
| Service 接口 | `ArticleService` | 名词 + Service |
| Service 实现 | `ArticleServiceImpl` | 同上 + Impl |
| Mapper | `ArticleMapper` | 名词 + Mapper |
| Entity | `Article` | 名词，数据库表映射 |
| VO | `ArticleVO` | 名词 + VO |
| AOP 注解 | `LoginCheck` | 名词/动宾短语 |
| 枚举 | `PoetryEnum` | 名词 + Enum |
| 常量类 | `CommonConst` | 名词 + Const |
| 配置类 | `CorsConfig` | 名词 + Config |
| 异常类 | `PoetryException` | 名词 + Exception |
| 工具类 | `StringUtil` | 名词 + Util |

- 包名全小写，多级包按功能划分：`controller`、`service`、`dao`、`entity`、`vo`、`im`、`config`、`enums`、`aop`、`utils`。
- 方法名、变量名使用 camelCase，常量使用 UPPER_SNAKE_CASE。

## 4. 安全与鉴权规范

- 登录校验统一使用 `@LoginCheck` 注解，支持权限等级参数（如 `@LoginCheck(1)`）。
- 防重复提交使用 `@SaveCheck` 注解，避免同一用户短时间内重复提交相同表单。
- 敏感接口（修改密码、删除资源）需再次校验用户身份。
- 接口响应统一通过 `PoetryResult` 包装，避免泄露堆栈信息。
- 全局异常处理在 `PoetryExceptionHandler` 中完成，按异常类型返回对应错误码。

## 5. 缓存规范

- 缓存工具类：`PoetryCache`，使用前确认 key 命名规范。
- 缓存 key 统一使用 `CommonConst` 中定义的常量前缀。
- 更新/删除数据后必须清理相关缓存，避免脏数据。
- 缓存仅用于热点查询，非核心数据不要过度缓存。

## 6. 数据规范

- 逻辑删除：`logic-delete-value: 1` 表示已删除，`0` 表示未删除。
- 数据自动填充：`@TableField(fill = FieldFill.INSERT)` 配置创建时间、创建人。
- 更新时填充：`@TableField(fill = FieldFill.INSERT_UPDATE)` 配置更新时间。
- 分页查询统一使用 `Page<T>`，避免手动拼接 limit/offset。
- 大字段（文章内容、配置内容）使用 `TEXT` / `MEDIUMTEXT` 类型。

## 7. IM 模块规范

- WebSocket 启动器使用 `@ConditionalOnProperty` 控制启用，默认需显式开启。
- 消息体统一使用 `ImMessage`，消息类型通过 `ImEnum` 枚举管理。
- 消息处理逻辑集中在 `ImWsMsgHandler`，禁止在 Controller 中混入 WebSocket 逻辑。
- 心跳超时、IP 统计、AIO 监听等通用配置集中在 `ImConfigConst`。
- 聊天记录存储使用独立 Mapper（`im/` 目录下），与业务表隔离。

## 8. 日志与异常规范

- 使用 `@Slf4j` 注解自动生成 log 实例。
- 关键业务操作（登录、注册、删除、支付相关）记录日志。
- 异常信息中避免打印敏感字段（密码、token、密钥）。
- 自定义业务异常继承 `PoetryRuntimeException`，通过 `CodeMsg` 返回错误码与提示信息。

## 9. Git 与提交规范

- 提交信息格式：`type(scope): description`
  - type：`feat`、`fix`、`docs`、`style`、`refactor`、`test`、`chore`
  - scope：`article`、`user`、`comment`、`im`、`config`、`mapper` 等
- 单次提交保持原子性，一个提交只做一类变更。
- 禁止提交包含真实密钥的配置文件；生产配置通过环境变量或独立配置中心管理。

## 10. 接口文档规范

- 接口变更必须同步更新 SpringDoc 注解描述。
- Controller 方法上补充 `@Operation` 注解，描述接口用途。
- 参数对象字段添加 `@Schema` 注解，说明含义与是否必填。
- 枚举类型需在文档中说明取值含义。
