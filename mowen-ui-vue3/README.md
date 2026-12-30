# MOWEN 博客前端 Vue 3 版（mowen-ui-vue3）

博客前台 + 后台管理 + IM 即时通讯的三合一前端项目，基于 **Vue 3 + TypeScript + Element Plus + Pinia + Vite** 构建。

> 本项目为 MOWEN 博客系统重构的新版本，旧版本 `mowen-ui/`（Vue 2）保留不动。

## 技术栈

| 类别 | 版本/说明 |
|---|---|
| 核心框架 | Vue 3.4+、Vue Router 4、Pinia 2 |
| UI 组件库 | Element Plus 2.6+ |
| 构建工具 | Vite 5 |
| 语言 | TypeScript（渐进式引入） |
| HTTP 请求 | Axios |
| 富文本 | Markdown-it + DOMPurify + md-editor-v3 |
| 加密 | CryptoJS（AES） |
| 代码检查 | ESLint + Prettier |

## 快速开始

### 环境要求

- Node.js >= 22（推荐 Node 22 LTS，通过 mise 管理：`.mise.toml` 已配置）
- npm 或 yarn
- 后端服务已启动（默认 `http://localhost:9528`）

### 安装依赖

```bash
cd mowen-ui-vue3
npm install
```

### 开发模式

```bash
npm run dev
```

访问：http://localhost:8091

### 生产构建

```bash
npm run build
```

构建产物输出到 `dist/`。

### 代码检查

```bash
npm run lint
```

## 项目结构

```
mowen-ui-vue3/
├── public/                      # 静态资源
├── src/
│   ├── main.ts                  # 入口文件
│   ├── App.vue                  # 根组件
│   ├── env.d.ts                 # TypeScript 环境声明
│   ├── api/                     # API 调用层
│   │   └── admin/               # 后台管理 API
│   │       ├── auth.ts          # 登录/登出
│   │       ├── article.ts       # 文章管理
│   │       ├── user.ts          # 用户管理
│   │       ├── comment.ts       # 评论管理
│   │       ├── sort.ts          # 分类管理
│   │       ├── config.ts        # 配置管理
│   │       ├── resource.ts      # 资源管理
│   │       ├── webInfo.ts       # 站点信息
│   │       ├── treeHole.ts      # 留言管理
│   │       └── family.ts        # 表白墙管理
│   ├── components/              # 页面与业务组件
│   │   ├── pages/               # 博客前台页面
│   │   ├── admin/               # 后台管理页面
│   │   │   ├── layout/          # 后台布局（AdminLayout/Header/Sidebar）
│   │   │   ├── login/           # 管理员登录
│   │   │   ├── welcome/         # 欢迎页
│   │   │   ├── dashboard/       # 数据看板
│   │   │   ├── webEdit/         # 站点设置
│   │   │   ├── user/            # 用户管理
│   │   │   ├── article/         # 文章管理（列表+编辑）
│   │   │   ├── sort/            # 分类管理
│   │   │   ├── config/          # 配置管理
│   │   │   ├── comment/         # 评论管理
│   │   │   ├── treeHole/        # 留言管理
│   │   │   ├── resource/        # 资源管理+资源聚合
│   │   │   └── love/            # 表白墙管理
│   │   ├── common/              # 公共组件
│   │   └── comment/             # 评论组件
│   ├── composables/             # 组合式函数
│   ├── router/                  # 路由
│   │   ├── index.ts             # 路由实例+守卫
│   │   └── admin.ts             # 后台管理路由
│   ├── stores/                  # Pinia 状态管理
│   │   ├── admin.ts             # 管理员状态
│   │   ├── user.ts              # 用户状态
│   │   ├── sysConfig.ts         # 系统配置
│   │   └── webInfo.ts           # 站点信息
│   ├── utils/                   # 工具函数
│   │   ├── request.ts           # Axios 封装+拦截器
│   │   ├── constant.ts          # 常量配置
│   │   ├── common.ts            # 通用工具（isEmpty/isMobile）
│   │   └── crypto.ts            # AES 加解密
│   └── types/                   # TypeScript 类型定义
├── index.html
├── vite.config.ts
├── tsconfig.json
├── package.json
├── README.md
├── CODING_STANDARDS.md
└── CONTRIBUTING.md
```

## 路由说明

### 后台管理路由

| 路径 | 组件 | 说明 |
|---|---|---|
| `/admin/login` | `login/AdminLogin.vue` | 管理员登录页 |
| `/admin/welcome` | `welcome/WelcomePage.vue` | 欢迎页 |
| `/admin/dashboard` | `dashboard/DashboardPage.vue` | 数据看板 |
| `/admin/webEdit` | `webEdit/WebEditPage.vue` | 站点设置 |
| `/admin/user` | `user/UserListPage.vue` | 用户管理 |
| `/admin/article` | `article/ArticleListPage.vue` | 文章列表 |
| `/admin/article/edit` | `article/ArticleEditPage.vue` | 文章编辑 |
| `/admin/sort` | `sort/SortListPage.vue` | 分类管理 |
| `/admin/config` | `config/ConfigListPage.vue` | 配置管理 |
| `/admin/comment` | `comment/CommentListPage.vue` | 评论管理 |
| `/admin/treeHole` | `treeHole/TreeHoleListPage.vue` | 留言管理 |
| `/admin/resource` | `resource/ResourceListPage.vue` | 资源管理 |
| `/admin/resourcePath` | `resource/ResourcePathListPage.vue` | 资源聚合 |
| `/admin/love` | `love/LoveListPage.vue` | 表白墙管理 |

### 博客前台路由

| 路径 | 组件 | 说明 |
|---|---|---|
| `/` | `pages/Home.vue` | 首页 |
| `/sort` | `pages/Sort.vue` | 分类浏览 |
| `/article/:id` | `pages/Article.vue` | 文章详情 |
| `/user` | `pages/User.vue` | 用户中心 |
| ... | ... | ... |

> 博客前台页面在 Phase 1 后续阶段迁移，当前已完成后台管理全部页面。

## 请求架构

`src/utils/request.ts` 基于 Axios 封装：

- `baseURL` 从 `.env` 环境变量 `VITE_API_BASE_URL` 读取（开发/生产默认 `/api`）
- 请求拦截器自动注入 `Authorization` header：后台接口（`/admin/*`）及管理员上下文用 `adminToken`，其余用 `userToken`
- 响应拦截器仅在 JSON 响应 `code === 300` 时清除 Token 并跳转 `/admin/login`
- 响应返回完整 API body `{ code, message, data }`
- 导出 `get`、`post`、`upload`、`uploadQiniu` 四个核心方法
- 管理员登录使用 `application/x-www-form-urlencoded` 格式

### 环境变量

| 文件 | 变量 | 默认值 | 说明 |
|---|---|---|---|
| `.env.development` | `VITE_API_TARGET` | `http://localhost:9528` | Vite proxy 转发目标（后端地址） |
| `.env.development` | `VITE_API_BASE_URL` | `/api` | axios 请求前缀 |
| `.env.production` | `VITE_API_BASE_URL` | `/api` | 生产环境请求前缀 |

改后端端口只需修改 `.env.development` 的 `VITE_API_TARGET` 一处。

## 功能特性

### 后台管理

- 管理员登录/登出
- 数据看板（访问统计）
- 站点设置（基础信息 + 公告 + 随机名称/头像/封面）
- 用户管理（列表 + 搜索 + 状态切换 + 类型修改 + 等级修改 + 赞赏编辑）
- 文章管理（列表 + 搜索 + 编辑 + Markdown 编辑器 + 封面上传 + 状态切换）
- 分类管理（分类 CRUD + 标签 CRUD + 双层表格）
- 配置管理（CRUD）
- 评论管理（列表 + 搜索 + 删除）
- 留言管理（列表 + 删除）
- 资源管理（列表 + 上传 + 删除 + 状态切换）
- 资源聚合（CRUD + 封面上传 + 文件上传）
- 表白墙管理（列表 + 搜索 + 删除 + 状态切换）

### 博客前台（Phase 1 后续阶段）

- 首页（背景图 + 签名墙 + 打印机动效 + 分类文章 + 文章列表）
- 文章详情（封面 + 信息 + Markdown 内容 + 评论）
- 分类页、用户中心、微言、随笔、爱情、收藏、旅拍、趣事等

## 注意事项

- `vite.config.ts` 中开发端口为 `8091`，`host: '0.0.0.0'` 支持局域网 IP 访问
- 开发环境通过 Vite proxy 将 `/api` 代理到 `VITE_API_TARGET`（默认 `http://localhost:9528`）
- 已配置 HMR 热更新，修改代码自动刷新
- 生产环境需配置 Nginx 反向代理，将 `/api` 转发到后端服务
- 后台路由带 `meta: { requiresAuth: true }`，未登录会重定向到 `/admin/login`
- TypeScript 采用渐进式引入，新代码使用 TS
- 代码规范要求**语句以分号结尾**，详见 `CODING_STANDARDS.md`
- **旧项目代码永久保留**，禁止删除或替换 `mowen-ui/`、`mowen-im-ui/`、`mowen-server/`

## 相关项目

| 目录 | 说明 |
|---|---|
| `../mowen-ui/` | 旧博客前端（Vue 2），保留不动 |
| `../mowen-im-ui/` | 旧 IM 前端（Vue 3），保留不动 |
| `../mowen-server/` | 后端服务（Spring Boot 2.7），保留不动 |
| `../mowen-ui-react/` | React 版前端（Phase 3，规划中） |
| `../mowen-server-v2/` | 新后端（Phase 4，规划中） |
| `../mowen-mobile/` | 移动端（Phase 5，规划中） |
