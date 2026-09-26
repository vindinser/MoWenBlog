# MOWEN 博客后端（mowen-server）

MOWEN 博客 + IM 系统的后端服务，基于 Spring Boot 2.7.18 + MyBatis-Plus 3.4.3.1 构建，采用 Maven 多模块结构。

## 技术栈

| 类别 | 版本/说明 |
| --- | --- |
| 核心框架 | Spring Boot 2.7.18 |
| ORM | MyBatis-Plus 3.4.3.1 |
| 语言版本 | Java 8 |
| 构建工具 | Maven |
| 数据库 | MySQL + Druid 连接池 |
| 工具库 | Hutool 5.8.22、Lombok 1.18.30 |
| 文档 | SpringDoc OpenAPI 1.6.15 |
| 即时通讯 | Tio WebSocket Server |
| 其他 | ip2region（离线 IP 地址定位）、spring-boot-starter-mail |

## 前置条件

- JDK 1.8
- Maven 3.6+
- MySQL 5.7+ 或 8.0（需根据 `application.yml` 调整驱动与时区）
- 数据库名：`mowen`
- 初始化 SQL：`mowen-server/sql/mowen.sql`

## 快速开始

### 1. 克隆仓库并初始化数据库

```bash
# 确保 MySQL 已启动
mysql -u root -p
CREATE DATABASE IF NOT EXISTS mowen DEFAULT CHARACTER SET utf8mb4 DEFAULT COLLATE utf8mb4_unicode_ci;

# 导入初始化 SQL
mysql -u root -p mowen < mowen-server/sql/mowen.sql
```

### 2. 修改配置

编辑 `poetry-web/src/main/resources/application.yml`：

- 数据库用户名密码
- 邮箱 SMTP 授权码
- 七牛云存储 AK/SK（生产环境建议通过环境变量注入）

### 3. 构建项目

```bash
cd mowen-server
mvn clean package -DskipTests
```

构建产物：`poetry-web/target/mowen-server.jar`

### 4. 启动服务

方式一：IDE 直接运行 `PoetryApplication`

方式二：命令行运行

```bash
java -jar poetry-web/target/mowen-server.jar
```

默认端口：`9528`

## 项目结构

```
mowen-server/
├── pom.xml                                    # 父 POM，管理依赖版本与仓库
├── poetry-web/                                # 唯一子模块
│   ├── pom.xml
│   ├── sql/
│   │   └── mowen.sql                          # 数据库初始化脚本
│   └── src/
│       ├── main/
│       │   ├── java/com/ld/poetry/
│       │   │   ├── PoetryApplication.java     # 启动类，启用定时任务与异步
│       │   │   ├── controller/                # REST 接口层
│       │   │   │   ├── ArticleController.java
│       │   │   │   ├── UserController.java
│       │   │   │   ├── CommentController.java
│       │   │   │   ├── SortLabelController.java
│       │   │   │   ├── ResourceController.java
│       │   │   │   ├── ResourceAggregationController.java
│       │   │   │   ├── PictureController.java
│       │   │   │   ├── MusicController.java
│       │   │   │   ├── FriendController.java
│       │   │   │   ├── FamilyController.java
│       │   │   │   ├── CollectController.java
│       │   │   │   ├── WeiYanController.java
│       │   │   │   ├── WebInfoController.java
│       │   │   │   ├── SysConfigController.java
│       │   │   │   ├── TreeHoleController.java
│       │   │   │   ├── QiniuController.java
│       │   │   │   ├── AdminUserController.java
│       │   │   │   ├── AdminController.java
│       │   │   │   ├── AdminCommentController.java
│       │   │   │   ├── AdminArticleController.java
│       │   │   │   └── HistoryInfoController.java
│       │   │   ├── service/                   # 业务逻辑层
│       │   │   │   ├── ArticleService.java
│       │   │   │   ├── UserService.java
│       │   │   │   ├── CommentService.java
│       │   │   │   ├── SortService.java
│       │   │   │   ├── ResourceService.java
│       │   │   │   ├── FamilyService.java
│       │   │   │   ├── HistoryInfoService.java
│       │   │   │   ├── WeiYanService.java
│       │   │   │   ├── WebInfoService.java
│       │   │   │   └── SysConfigService.java
│       │   │   ├── dao/                       # MyBatis-Plus Mapper 接口
│       │   │   │   ├── ArticleMapper.java
│       │   │   │   ├── UserMapper.java
│       │   │   │   ├── CommentMapper.java
│       │   │   │   ├── SortMapper.java
│       │   │   │   ├── LabelMapper.java
│       │   │   │   ├── ResourceMapper.java
│       │   │   │   ├── ResourcePathMapper.java
│       │   │   │   ├── FamilyMapper.java
│       │   │   │   ├── HistoryInfoMapper.java
│       │   │   │   ├── WebInfoMapper.java
│       │   │   │   ├── WeiYanMapper.java
│       │   │   │   ├── TreeHoleMapper.java
│       │   │   │   └── SysConfigMapper.java
│       │   │   ├── entity/                    # 数据库实体类
│       │   │   │   ├── Article.java
│       │   │   │   ├── User.java
│       │   │   │   ├── Comment.java
│       │   │   │   ├── Sort.java
│       │   │   │   ├── Label.java
│       │   │   │   ├── Resource.java
│       │   │   │   ├── ResourcePath.java
│       │   │   │   ├── Family.java
│       │   │   │   ├── HistoryInfo.java
│       │   │   │   ├── WebInfo.java
│       │   │   │   ├── WeiYan.java
│       │   │   │   ├── TreeHole.java
│       │   │   │   └ ─ SysConfig.java
│       │   │   ├── vo/                        # 请求/响应 DTO
│       │   │   │   ├── BaseRequestVO.java
│       │   │   │   ├── ArticleVO.java
│       │   │   │   ├── UserVO.java
│       │   │   │   ├── CommentVO.java
│       │   │   │   ├── FamilyVO.java
│       │   │   │   ├── FileVO.java
│       │   │   │   ├── ResourcePathVO.java
│       │   │   │   └ ─ ResourceVO.java
│       │   │   ├── im/websocket/             # IM WebSocket 模块
│       │   │   │   ├── TioWebsocketStarter.java
│       │   │   │   ├── ImWsMsgHandler.java
│       │   │   │   ├── ImServerAioListener.java
│       │   │   │   ├── ImIpStatListener.java
│       │   │   │   ├── ImMessage.java
│       │   │   │   ├── ImEnum.java
│       │   │   │   ├── ImConfigConst.java
│       │   │   │   ├── MessageCache.java
│       │   │   │   └ ─ TioUtil.java
│       │   │   ├── config/                   # Spring / Web / MyBatis 配置
│       │   │   │   ├── CorsConfig.java
│       │   │   │   ├── MybatisPlusConfig.java
│       │   │   │   ├── WebInfoConfigurer.java
│       │   │   │   ├── WebInfoHandlerInterceptor.java
│       │   │   │   ├── PoetryFilter.java
│       │   │   │   ├── PoetryApplicationRunner.java
│       │   │   │   ├── DataAutoFill.java
│       │   │   │   ├── PoetryResult.java
│       │   │   │   └ ─ CustomEnvironmentPostProcessor.java
│       │   │   ├── aop/                       # 切面
│       │   │   │   ├── LoginCheck.java
│       │   │   │   ├── LoginCheckAspect.java
│       │   │   │   ├── SaveCheck.java
│       │   │   │   ├── SaveCheckAspect.java
│       │   │   │   ├── ResourceCheck.java
│       │   │   │   └ ─ ResourceCheckAspect.java
│       │   │   ├── handle/                   # 异常与定时任务
│       │   │   │   ├── PoetryExceptionHandler.java
│       │   │   │   ├── PoetryLoginException.java
│       │   │   │   ├── PoetryRuntimeException.java
│       │   │   │   └ ─ ScheduleTask.java
│       │   │   ├── enums/                    # 枚举与错误码
│       │   │   │   ├── CodeMsg.java
│       │   │   │   ├── PoetryEnum.java
│       │   │   │   ├── CommentTypeEnum.java
│       │   │   │   ├── UserLvEnum.java
│       │   │   │   ├── ViewTypeEnum.java
│       │   │   │   └ ─ CommonConst.java
│       │   │   └ ─ utils/                    # 工具类
│       │   │       ├── CodeGenerator.java
│       │   │       ├── StringUtil.java
│       │   │       ├── CommonQuery.java
│       │   │       ├── PoetryUtil.java
│       │   │       └ ─ cache/
│       │   │           └ ─ PoetryCache.java
│       │   └ ─ resources/
│       │       ├── application.yml            # 主配置
│       │       ├── mapper/                    # MyBatis XML Mapper
│       │       │   ├── ArticleMapper.xml
│       │       │   ├── UserMapper.xml
│       │       │   ├── CommentMapper.xml
│       │       │   ├── SortMapper.xml
│       │       │   ├── LabelMapper.xml
│       │       │   ├── ResourceMapper.xml
│       │       │   ├── ResourcePathMapper.xml
│       │       │   ├── FamilyMapper.xml
│       │       │   ├── HistoryInfoMapper.xml
│       │       │   ├── WebInfoMapper.xml
│       │       │   ├── WeiYanMapper.xml
│       │       │   ├── TreeHoleMapper.xml
│       │       │   ├── SysConfigMapper.xml
│       │       │   └ ─ im/
│       │       │       ├── ImChatUserMessageMapper.xml
│       │       │       ├── ImChatUserGroupMessageMapper.xml
│       │       │       ├── ImChatUserFriendMapper.xml
│       │       │       ├── ImChatGroupUserMapper.xml
│       │       │       └ ─ ImChatGroupMapper.xml
│       │       └ ─ application-dev.yml / application-prod.yml（如有）
│       └ ─ test/                              # 单元测试
```

## 核心模块说明

### REST API

- 文章模块：保存、删除、更新、列表、详情、分类文章聚合
- 用户模块：注册、登录、Token 登录、退出、个人信息、验证码、密码管理、订阅专栏
- 评论模块：评论列表、保存、删除
- 资源模块：资源、资源路径、图片、音乐管理
- 分类与标签：分类列表、标签管理
- 后台管理：用户、文章、评论、分类、配置、树洞、资源全量管理
- 站点配置：WebInfo 增删改查
- 历史记录：HistoryInfo 记录用户浏览行为
- 七牛云：获取上传凭证

### IM 模块

- 基于 Tio WebSocket Server 实现
- 通过 `@ConditionalOnProperty(name = "im.enable", havingValue = "true")` 控制是否启用
- 支持：单聊、群聊、好友关系、群组成员管理
- 心跳超时、IP 统计、AIO 监听均由配置类统一管理

### 通用特性

- 统一响应包装：`PoetryResult<T>`
- 全局异常处理：`PoetryExceptionHandler`
- 登录校验：`@LoginCheck` 切面，支持不同权限等级
- 防重复提交：`@SaveCheck` 切面
- 逻辑删除：MyBatis-Plus 全局配置，未删除为 `0`，已删除为 `1`
- 缓存：`PoetryCache` 用于热点数据缓存，更新时手动清理对应 key
- 数据自动填充：`DataAutoFill` 处理创建人、创建时间、更新人等公共字段

## 关键配置说明

### application.yml 要点

- 服务端口：`9528`
- Tomcat：最大线程数 50、最大连接数 100、连接超时 60s
- 文件上传：单文件最大 100MB，表单总大小 100MB
- MyBatis-Plus：XML 路径 `classpath*:mapper/**/*.xml`，控制台 SQL 日志输出
- 邮件：QQ SMTP，SSL 465 端口
- 数据库：Druid 连接池，MySQL 8 驱动，时区 `Asia/Shanghai`
- 验证码：6 位数字，有效期 300 秒，最大尝试 5 次
- 存储：默认七牛云，本地存储开关 `local.enable=false`

### Maven 仓库

- 使用华为云镜像：`https://mirrors.huaweicloud.com/repository/maven/`
- 不依赖 Maven Central，需确保网络可访问华为云镜像

## 部署说明

### 开发环境

- 直接运行 `PoetryApplication`
- 确保 `mowen` 数据库与表结构已就绪
- 前端通过 `npm run dev` 启动，分别访问：
  - 博客前端：http://localhost:8090
  - IM 前端：http://localhost:9529/im/

### 生产环境

- 建议通过 `application-prod.yml` 覆盖敏感配置，禁止提交真实密钥。
- 七牛云存储需配置域名解析与 CDN。
- 本地存储需配合 Nginx 配置静态资源路径 `/uploads`。
- IM WebSocket 需确保防火墙开放对应端口。

## 注意事项

- Java 8 目标，请勿升级 JDK 到 17+，除非同步完成 `javax.*` 到 `jakarta.*` 的迁移。
- `application.yml` 中硬编码了邮箱、数据库、七牛云密钥，当前为开发/本地配置，生产环境请替换为环境变量或加密配置。
- Druid 监控页面与 SpringDoc 接口文档在生产环境建议关闭或限制访问。

## 相关项目

- 博客前端：`../mowen-ui`
- IM 前端：`../mowen-im-ui`
