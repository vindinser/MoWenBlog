# MOWEN IM 前端（mowen-im-ui）

即时通讯 / 聊天前端项目，基于 Vue 3 + Element Plus + Naive UI 构建。作为 MOWEN 博客系统的 IM 模块，提供聊天、好友、群组、树洞等即时通讯能力。

## 技术栈

| 类别 | 版本/说明 |
| --- | --- |
| 核心框架 | Vue 3、Vue Router 4、Vuex 4 |
| UI 组件库 | Element Plus、Naive UI |
| HTTP 请求 | Axios |
| WebSocket | reconnecting-websocket + 自定义 `tiows` 封装 |
| 工具库 | CryptoJS、qs |
| 构建工具 | @vue/cli-service 4.5.13 |
| 代码检查 | ESLint + @vue/eslint-config-standard |

## 快速开始

### 环境要求

- Node.js >= 12（推荐 Node.js 14+）
- npm 或 yarn
- 博客前端 `mowen-ui` 已启动（部分鉴权依赖其登录态）
- 后端服务与 IM WebSocket 服务已启动

### 安装依赖

```bash
cd mowen-im-ui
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

访问：http://localhost:9529/im/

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
mowen-im-ui/
├── public/                          # 静态资源与入口模板
├── src/
│   ├── main.js                      # 入口文件，引入 Element Plus、Naive UI、路由、状态管理
│   ├── App.vue                      # 根组件
│   ├── assets/                      # 全局样式、图片、字体
│   ├── components/                  # 页面与业务组件
│   │   ├── index.vue                # 聊天主页
│   │   ├── common/                  # 公共组件
│   │   │   ├── chat.vue             # 聊天窗口
│   │   │   ├── emoji.vue            # 表情面板
│   │   │   ├── commentBox.vue       # 评论框
│   │   │   ├── groupInfo.vue        # 群信息
│   │   │   ├── treeHole.vue         # 树洞
│   │   │   ├── proButton.vue        # 按钮组件
│   │   │   └── uploadPicture.vue    # 图片上传
│   ├── hooks/                        # Composition API 钩子
│   ├── router/
│   │   └── index.js                 # 路由定义、路由守卫
│   ├── store/
│   │   └── index.js                 # Vuex 全局状态
│   └── utils/
│       ├── request.js               # Axios 封装，统一带 token
│       ├── constant.js              # 接口 baseURL、WebSocket 配置、常量
│       ├── common.js                # 通用工具方法
│       ├── im.js                    # IM 业务逻辑
│       ├── tiows.js                 # Tio WebSocket 客户端封装
│       └── ajaxUpload.js            # 图片上传封装
└── vue.config.js                    # 端口 9529、publicPath /im/、gzip 压缩
```

## 路由说明

| 路径 | 组件 | 说明 |
| --- | --- | --- |
| `/` | `index.vue` | 聊天主页（需登录） |

> 当前版本路由较简单，聊天主页为唯一入口，内部通过状态管理切换聊天/群组/树洞等视图。

## 请求与 WebSocket 架构

### HTTP 请求

`src/utils/request.js` 基于 Axios 封装，主要能力：

- `baseURL` 从 `src/utils/constant.js` 读取，默认 `http://localhost:9528`
- 自动携带 `userToken`
- 响应拦截中若 `code === 300`，则清除 token 并跳转登录
- `post`、`get`、`upload`、`uploadQiniu` 四个核心方法

### WebSocket 连接

`src/utils/tiows.js` 封装 Tio WebSocket 客户端，配合 `src/utils/im.js` 处理：

- 连接地址：`ws://localhost:9324`（开发环境）
- 消息类型通过 `ImEnum` 定义，与后端 `ImEnum` 保持一致
- 断线自动重连：依赖 `reconnecting-websocket`
- 心跳检测由服务端控制超时时间

## 功能特性

- 单聊、群聊
- 好友管理
- 群组管理
- 树洞匿名发言
- 表情、图片、消息撤回等基础聊天能力
- 与博客用户体系打通，复用 `mowen-ui` 登录态

## 部署说明

### 开发环境

- 前端：http://localhost:9529/im/
- 后端 API：http://localhost:9528
- WebSocket：ws://localhost:9324

### 生产环境

- `vue.config.js` 设置 `publicPath: '/im/'`，需通过 Nginx 等反向代理将 `/im/` 路径指向本前端产物。
- 静态资源建议开启 gzip 或 brotli。
- WebSocket 地址通过 `constant.js` 配置，生产环境需修改为对应域名。

## 注意事项

- 本项目为 IM 独立前端，不处理登录页；依赖 `mowen-ui` 提供的登录认证。
- `router/index.js` 中路由守卫要求必须登录才能访问 `/`。
- 开发时确保 `mowen-ui` 可正常登录并持有 `userToken`，否则 IM 接口会鉴权失败。

## 相关项目

- 博客前端：`../mowen-ui`
- 后端服务：`../mowen-server`
