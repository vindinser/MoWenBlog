# CODING_STANDARDS.md

> 本文档基于项目现有代码风格总结而成，适用于 mowen-ui、mowen-im-ui、mowen-server 三个模块。

---

## 前端通用规范

### 文件命名

- 组件文件统一使用 **camelCase**：`articleList.vue`、`uploadPicture.vue`
- 工具函数文件使用 camelCase：`imUtil.js`、`changeData.js`

### 组件结构顺序

**mowen-ui（Vue 2 / Options API）**：

`js
export default {
  components: {},
  props: {},
  data() { return {} },
  computed: {},
  watch: {},
  created() {},
  mounted() {},
  destroyed() {},
  methods: {}
}
`

**mowen-im-ui（Vue 3 / Composition API）**：

`js
export default {
  components: {},
  props: {},
  setup(props, context) {
    // 1. 全局属性获取
    // 2. store / dialog hooks
    // 3. reactive 状态
    // 4. computed
    // 5. 函数
    // 6. return
  }
}
`

### Props 定义

使用对象语法，仅声明 `type`：

`js
props: {
  source: { type: Number },
  userId: { type: Number },
  list: { type: Array }
}
`

### 事件命名

统一使用 **camelCase**：

`js
this.$emit("deleteTreeHole", id)    // Vue 2
context.emit("sendMsg", data)       // Vue 3
`

### 样式规范

- 统一使用 `<style scoped>`
- 深度选择器使用 `>>>`（Element UI/Plus 组件覆盖）
- 主题色通过 CSS 变量：`var(--background)`、`var(--fontColor)`、`var(--themeBackground)`
- 响应式断点放在 `<style>` 末尾：`@media screen and (max-width: 700px)`

### 状态管理

- Vuex store 扁平结构，不使用 modules
- mutation 命名：`load{PropertyName}` / `change{PropertyName}`
- 状态与 localStorage 同步

### 导入顺序（mowen-im-ui）

`
1. utils
2. vuex
3. UI 库（naive-ui / element-plus）
4. vue 核心
5. hooks（自定义组合式函数）
6. 本地组件
`

mowen-ui 无严格顺序，建议参考上述分组。

---

## 后端规范

### 包结构

`
com.ld.poetry
  ├── controller/      # REST 控制器
  ├── service/         # 业务接口
  │   └── impl/        # 业务实现
  ├── dao/             # Mapper 接口（命名为 *Mapper）
  ├── entity/          # 数据库实体
  ├── vo/              # 请求/响应对象
  ├── enums/           # 枚举定义
  ├── config/          # 配置类、拦截器、PoetryResult
  ├── handle/          # 异常类 + 全局异常处理
  ├── aop/             # 自定义注解 + 切面
  ├── constants/       # 常量类
  ├── utils/           # 工具类
  └── im/              # WebSocket 聊天子系统
`

### 类命名

| 层级 | 命名规则 | 示例 |
|------|----------|------|
| Controller | `{Domain}Controller` | `ArticleController` |
| Admin Controller | `Admin{Domain}Controller` | `AdminArticleController` |
| Service 接口 | `{Domain}Service` | `ArticleService` |
| Service 实现 | `{Domain}ServiceImpl` | `ArticleServiceImpl` |
| Mapper | `{Domain}Mapper` | `ArticleMapper` |
| 实体 | 单数名词 | `Article`、`User` |
| VO | `{Domain}VO` | `ArticleVO`、`UserVO` |

### 方法命名

| 操作 | 命名 | 示例 |
|------|------|------|
| 新增 | `save{Domain}` | `saveArticle` |
| 查询单个 | `get{Domain}ById` | `getArticleById` |
| 查询列表 | `list{Domain}` | `listArticle` |
| 更新 | `update{Domain}` | `updateArticle` |
| 删除 | `delete{Domain}` | `deleteArticle` |

### 注解使用

- Controller：`@RestController` + `@RequestMapping("/{domain}")`
- 依赖注入：`@Autowired` 字段注入
- Service：`@Service`
- 权限校验：`@LoginCheck(level)`（0=管理员，1=登录用户，2=默认用户）
- 参数校验：`@Validated` + `@NotBlank` / `@NotNull`

### API 风格

- URL 包含动词：`/article/saveArticle`、`/article/deleteArticle`
- 查询和删除使用 `@GetMapping`，新增和更新使用 `@PostMapping`
- 不使用 `@PutMapping`、`@DeleteMapping`、`@PathVariable`
- 管理端接口前缀：`/admin/{domain}/{action}`

### 响应包装

所有接口返回 `PoetryResult<T>`：

`java
PoetryResult.success()           // code=200, 无数据
PoetryResult.success(data)       // code=200, 带数据
PoetryResult.fail("message")     // code=500
PoetryResult.fail(300, "msg")    // 自定义状态码
`

### 异常处理

- 统一通过 `@ControllerAdvice` 全局捕获
- 业务异常抛出 `PoetryRuntimeException`
- 认证异常抛出 `PoetryLoginException`
- Controller 中不使用 try/catch

### 实体类模板

`java
@Data
@EqualsAndHashCode(callSuper = false)
public class Article implements Serializable {
    private static final long serialVersionUID = 1L;
    // 字段...
}
`

### VO 转换

使用 `BeanUtils.copyProperties(source, target)` 进行 Entity ↔ VO 转换。

### 缓存

- 使用 `PoetryCache` 内存缓存（非 Redis）
- 缓存失效逻辑在 Controller 层手动调用 `PoetryCache.remove()`

---

## 通用约定

- 所有注释使用中文
- 不引入新依赖，优先使用项目已有工具（hutool、fastjson）
- Maven 仓库使用华为云镜像
- Java 版本锁定 1.8，不升级到 Jakarta 命名空间
