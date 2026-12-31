const CompressionPlugin = require('compression-webpack-plugin')

const detectLanHost = require('./scripts/detectLanHost')
const { DevBannerPlugin, BuildBannerPlugin } = require('./scripts/buildPrint')
const lanHost = detectLanHost()

// dev 模式屏蔽 vue-cli 每次编译重复打印的地址块及首编提示（前缀匹配，含空行，仅 dev 生效）
if (process.env.NODE_ENV !== 'production') {
  const nativeLog = console.log
  const HIDDEN = [
    'App running at:',
    '- Local:',
    '- Network:',
    'Note that the development build is not optimized.',
    'To create a production build, run',
    'App is served in production mode.'
  ]
  console.log = function () {
    const first = arguments[0]
    if (typeof first === 'string') {
      const trimmed = first.trim()
      for (var i = 0; i < HIDDEN.length; i++) {
        if (trimmed.indexOf(HIDDEN[i]) === 0) return
      }
    }
    // 地址块前后的空行（vue-cli 在地址块前后各打一次空 console.log）
    if (arguments.length === 0) return
    return nativeLog.apply(console, arguments)
  }
}

module.exports = {
  // host 全接口绑定保证 localhost 可访问；public 让 DevBannerPlugin 显示探测到的局域网地址
  devServer: Object.assign({
    host: '0.0.0.0',
    port: 8090,
    https: false,
    open: false,
    progress: false // 禁用 webpack ProgressPlugin 的 ■■ 进度条，由 DevBannerPlugin 接管
  }, lanHost === '0.0.0.0' ? {} : { public: lanHost + ':8090' }),
  lintOnSave: false,
  productionSourceMap: false,
  configureWebpack: {
    plugins: [
      new CompressionPlugin({
        algorithm: 'gzip',
        test: /\.js$|\.html$|\.css$/,
        filename: '[path].gz[query]',
        minRatio: 1,
        threshold: 10240,
        deleteOriginalAssets: false
      }),
      new DevBannerPlugin({
        host: '0.0.0.0',
        port: 8090,
        public: lanHost === '0.0.0.0' ? '' : lanHost + ':8090'
      }),
      new BuildBannerPlugin()
    ]
  }
}
