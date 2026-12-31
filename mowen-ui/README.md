# MOWEN 博客前端（mowen-ui）

博客对外展示的前端项目，基于 Vue 2 + Element UI 构建。负责博客首页、文章列表、文章详情、分类、留言板、微言、个人中心、后台管理等公共页面与用户交互。

## 技术栈

| 类别 | 版本/说明 |
| --- | --- |
| 核心框架 | Vue 2.6、Vue Router 3、Vuex 3 |
| UI 组件库 | Element UI |
| HTTP 请求 | Axios |
| 富文本/ Markdown | Markdown-it、Mavon Editor |
| 工具库 | CryptoJS、DOMPurify、qs |
| 动效组件 | vue-seamless-scroll、vue-video-player、vue-baberrage |
| 构建工具 | @vue/cli-service 4.5 |
| 代码检查 | ESLint + @vue/eslint-config-standard |

## 快速开始

### 环境要求

- Node.js >= 10
- npm 或 yarn
- MySQL 与后端服务已启动（部分页面依赖接口数据）

### 安装依赖

```bash
cd mowen-ui
npm install
```

### 开发模式

```bash
npm run dev
# 或
npm run serve
# 或
npm run start
```

访问：http://localhost:8090

### 生产构建

```bash
npm run build
```

构建产物输出到 `dist/`，默认开启 gzip 压缩。

### 代码检查

```bash
npm run lint
```

> **Windows 注意**：项目 npm scripts 内通过 `set NODE_OPTIONS=--openssl-legacy-provider` 兼容旧版 OpenSSL。若在 Linux / macOS 运行，请手动设置环境变量：
> `NODE_OPTIONS=--openssl-legacy-provider npm run dev`

## 项目结构

```
mowen-ui/
├── public/                          # 静态资源与入口模板
├── src/
│   ├── main.js                      # 入口文件，引入 Element UI、路由、状态管理
│   ├── App.vue                      # 根组件
│   ├── assets/                      # 全局样式、图片、字体
│   ├── components/                  # 页面与业务组件
│   │   ├── index.vue                # 首页
│   │   ├── article.vue              # 文章详情
│   │   ├── articleList.vue          # 文章列表
│   │   ├── sort.vue                 # 分类页
│   │   ├── user.vue                 # 用户中心
│   │   ├── about.vue                # 关于页
│   │   ├── weiYan.vue               # 微言页
│   │   ├── letter.vue               # 书信页
│   │   ├── love.vue                 # 爱情页
│   │   ├── travel.vue               # 旅行页
│   │   ├── favorite.vue             # 收藏页
│   │   ├── funny.vue                # 趣事页
│   │   ├── friend.vue               # 友情链接
│   │   ├── message.vue              # 留言板
│   │   ├── jotting.vue              # 随笔页
│   │   ├── home.vue                 # 首页容器/外层布局
│   │   ├── myAside.vue              # 侧边栏
│   │   ├── comment/                 # 评论组件
│   │   │   ├── comment.vue
│   │   │   ├── commentBox.vue
│   │   │   └── graffiti.vue
│   │   ├── common/                  # 公共组件
│   │   │   ├── card.vue
│   │   │   ├── loader.vue
│   │   │   ├── photo.vue
│   │   │   ├── emoji.vue
│   │   │   ├── printer.vue
│   │   │   ├── process.vue
│   │   │   ├── proPage.vue / proButton.vue / proTag.vue
│   │   │   ├── sortArticle.vue
│   │   │   ├── treeHole.vue
│   │   │   ├── twoPoem.vue
│   │   │   ├── uploadPicture.vue
│   │   │   ├── videoPlayer.vue
│   │   │   └── zombie.vue
│   │   └── admin/                   # 后台管理页面
│   │       ├── admin.vue
│   │       ├── welcome.vue
│   │       ├── main.vue
│   │       ├── webEdit.vue
│   │       ├── verify.vue
│   │       ├── postList.vue / postEdit.vue
│   │       ├── userList.vue
│   │       ├── commentList.vue
│   │       ├── sortList.vue
│   │       ├── configList.vue
│   │       ├── treeHoleList.vue
│   │       ├── resourceList.vue
│   │       ├── resourcePathList.vue
│   │       ├── loveList.vue
│   │       └── common/
│   │           ├── sidebar.vue
│   │           └── myHeader.vue
│   ├── router/
│   │   └── index.js                 # 路由定义、路由守卫
│   ├── store/
│   │   └── index.js                 # Vuex 全局状态
│   ├── core/                        # 应用级核心模块（非组件非工具的基础设施）
│   │   ├── copyright.js             # 浏览器控制台启动签名（dev 打印 ASCII art，prod 仅签名）
│   │   └── watermark.js             # 全局水印（canvas 生成，body::after 平铺）
│   └── utils/
│       ├── request.js               # Axios 封装，统一带 token
│       ├── constant.js              # 接口 baseURL、常量
│       ├── common.js                # 通用工具方法
│       ├── title.js                 # 标题动态设置
│       ├── letter.js                # 书信相关逻辑
│       ├── ajaxUpload.js            # 图片上传封装
│       ├── bubble.js                # 气泡动效
│       ├── live2d.js                # Live2D 相关
│       ├── zdog.js                  # Zdog 动效
│       ├── twopeople.js             # 双人动效
│       ├── mousedown.js             # 鼠标交互
│       └── sakura.js                # 樱花动效
├── scripts/                        # 构建辅助脚本（webpack 插件、配置探测）
│   ├── buildPrint.js               # dev 首编 banner + 重编进度行 + build 完成横幅
│   └── detectLanHost.js            # 局域网 IPv4 探测（替代 default-gateway/wmic）
└── vue.config.js                    # 端口 8090、gzip、局域网探测、终端打印接管
```

## 路由说明

### 前台路由

| 路径 | 组件 | 说明 |
| --- | --- | --- |
| `/` | `index.vue` | 默认首页 |
| `/sort` | `sort.vue` | 分类浏览 |
| `/article/:id` | `article.vue` | 文章详情 |
| `/weiYan` | `weiYan.vue` | 微言 |
| `/jotting` | `jotting.vue` | 随笔 |
| `/love` | `love.vue` | 爱情 |
| `/favorite` | `favorite.vue` | 收藏 |
| `/travel` | `travel.vue` | 旅行 |
| `/message` | `message.vue` | 留言板 |
| `/about` | `about.vue` | 关于 |
| `/user` | `user.vue` | 用户中心 |
| `/letter` | `letter.vue` | 书信 |

### 后台路由

| 路径 | 组件 | 说明 |
| --- | --- | --- |
| `/admin/welcome` | `welcome.vue` | 欢迎页 |
| `/admin/main` | `main.vue` | 后台主布局 |
| `/admin/webEdit` | `webEdit.vue` | 站点信息编辑 |
| `/admin/userList` | `userList.vue` | 用户管理 |
| `/admin/postList` | `postList.vue` | 文章管理 |
| `/admin/postEdit` | `postEdit.vue` | 文章编辑 |
| `/admin/sortList` | `sortList.vue` | 分类管理 |
| `/admin/configList` | `configList.vue` | 配置管理 |
| `/admin/commentList` | `commentList.vue` | 评论管理 |
| `/admin/treeHoleList` | `treeHoleList.vue` | 树洞管理 |
| `/admin/resourceList` | `resourceList.vue` | 资源管理 |
| `/admin/resourcePathList` | `resourcePathList.vue` | 资源路径管理 |
| `/admin/loveList` | `loveList.vue` | 爱情记录管理 |
| `/admin/verify` | `verify.vue` | 后台登录页 |

## 请求架构

`src/utils/request.js` 基于 Axios 封装，主要能力：

- `baseURL` 从 `src/utils/constant.js` 读取
- 自动携带 `userToken` / `adminToken`（优先取 `isAdmin` 参数）
- 响应拦截中若 `code === 300`，则清除用户/管理员 token 并跳转登录
- `post`、`get`、`upload`、`uploadQiniu` 四个核心方法
- 支持 `json` 模式与 `application/x-www-form-urlencoded` 模式

## 功能特性

- 文章分类、标签、收藏、评论
- 用户注册/登录、验证码、忘记密码
- 管理员后台：文章/用户/评论/分类/配置/树洞/资源全量管理
- 站点配置（标题、公告等）可通过后台编辑
- 前端动效：樱花、Live2D、Zdog 等装饰性效果

## 注意事项

- `vue.config.js` 中 `lintOnSave: false`，ESLint 不会在开发时自动执行，提交前请手动运行 `npm run lint`。
- `productionSourceMap: false`，生产环境不生成 sourceMap。
- 后台路由带 `meta: { requiresAuth: true }`，未登录会重定向到 `/verify`。
- 项目默认用户名密码见后端文档说明。
- 终端输出：`npm run dev` 首次编译打印 ASCII banner + 青色 Local/Network 地址块，重编译仅打印进度行（`✈ ... 99%`）；`npm run build` 完成打印"打包成功了奥，去上线吧"。由 `scripts/buildPrint.js` 的 DevBannerPlugin/BuildBannerPlugin 接管，并屏蔽 vue-cli 每次编译重复打印的地址块。
- 全局水印：启动即显示"墨问博客"（`src/core/watermark.js`，canvas 生成 + `body::after` 平铺，`pointer-events: none` 不影响交互）；水印文字由 sys_config 配置项 `adminWatermarkText` 控制，`store` 加载配置后实时更新，空值回退默认。
- `scripts/detectLanHost.js` 用 `os.networkInterfaces()` 探测局域网 IPv4（Windows 上 `default-gateway` 依赖已移除的 `wmic`，会导致 vue-cli 的 Network 地址显示 unavailable）；换网络自动适配，无需改配置。

## 相关项目

- 后端服务：`../mowen-server`
- IM 前端：`../mowen-im-ui`，依赖本项目的登录态。
