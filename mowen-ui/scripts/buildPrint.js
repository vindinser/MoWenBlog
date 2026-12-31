/**
 * 构建/启动终端打印
 * @description dev 首次编译完成打印 ASCII banner + 地址块（替代 vue-cli 每次编译的重复输出）；
 *              重编译打印进度行；build 完成打印"打包成功了奥"
 */

var DEV_ART = [
  '                                                                                                  ',
  '            ▒▒               ███████                  ░░░░░░░░░░░                    ░░░      ',
  '          ▒▒▒▒             ████████████             ░░░░░░░░░░░░░░░                ░░░░░      ',
  '        ▒▒▒▒▒▒            ████      ████           ░░░░░        ░░░░              ░░░░░░      ',
  '      ▒▒▒▒▒▒▒▒           ████         ███          ░░░░         ░░░░             ░░░ ░░░      ',
  '    ▒▒▒▒▒▒  ▒▒▒          ████           ███          ░░         ░░░░░           ░░░░  ░░░      ',
  '    ▒▒     ▒▒▒          ███            ███                    ░░░░░           ░░░░   ░░░      ',
  '           ▒▒▒          ███            ███                 ░░░░░░            ░░░░    ░░░      ',
  '           ▒▒▒          ███            ███               ░░░░░             ░░░░      ░░░      ',
  '           ▒▒▒          ███            ███             ░░░░░             ░░░░░░░░░░░░░░░░░░   ',
  '           ▒▒▒           ███         ████            ░░░░                            ░░░      ',
  '           ▒▒▒            ███       ████           ░░░░                              ░░░      ',
  '           ▒▒▒             ████████████           ░░░░░░░░░░░░░░░░░░                 ░░░      ',
  '           ▒▒                 ██████              ░░░░░░░░░░░░░░░░░░                 ░░░░░       ',
  '                                                                                                  ',
  '    ██░ ██ ▓█████  ██▓     ██▓     ▒█████        █     █░ ▒█████   ██▀███   ██▓    ▓█████▄    ',
  '   ▓██░ ██▒▓█   ▀ ▓██▒    ▓██▒    ▒██▒  ██▒     ▓█░ █ ░█░▒██▒  ██▒▓██ ▒ ██▒▓██▒    ▒██▀ ██▌   ',
  '   ▒██▀▀██░▒███   ▒██░    ▒██░    ▒██░  ██▒     ▒█░ █ ░█ ▒██░  ██▒▓██ ░▄█ ▒▒██░    ░██   █▌   ',
  '   ░▓█ ░██ ▒▓█  ▄ ▒██░    ▒██░    ▒██   ██░     ░█░ █ ░█ ▒██   ██░▒██▀▀█▄  ▒██░    ░▓█▄   ▌   ',
  '   ░▓█▒░██▓░▒████▒░██████▒░██████▒░ ████▓▒░     ░░██▒██▓ ░ ████▓▒░░██▓ ▒██▒░██████▒░▒████▓    ',
  '    ▒ ░░▒░▒░░ ▒░ ░░ ▒░▓  ░░ ▒░▓  ░░ ▒░▒░▒░      ░ ▓░▒ ▒  ░ ▒░▒░▒░ ░ ▒▓ ░▒▓░░ ▒░▓  ░ ▒▒▓  ▒    ',
  '    ▒ ░▒░ ░ ░ ░  ░░ ░ ▒  ░░ ░ ▒  ░  ░ ▒ ▒░        ▒ ░ ░    ░ ▒ ▒░   ░▒ ░ ▒░░ ░ ▒  ░ ░ ▒  ▒    ',
  '    ░  ░░ ░   ░     ░ ░     ░ ░   ░ ░ ░ ▒         ░   ░  ░ ░ ░ ▒    ░░   ░   ░ ░    ░ ░  ░    ',
  '    ░  ░  ░   ░  ░    ░  ░    ░  ░    ░ ░           ░        ░ ░     ░         ░  ░   ░       ',
  '                                                                                    ░         ',
  '                                                                                                  ',
  '                                                                             --  nononobug     '
].join('\n')

/**
 * dev 专用：首次编译完成打印 banner + 地址块；重编译打印进度行
 * 输出走 process.stdout，绕过 vue.config.js 的 console.log 过滤
 * @param {object} options - { host, port, public } 由 vue.config.js 传入
 */
class DevBannerPlugin {
  constructor(options) {
    const host = (options && options.host) || 'localhost'
    this.localHost = (host === '0.0.0.0' || host === '::') ? 'localhost' : host
    this.port = (options && options.port) || 8090
    this.publicUrl = (options && options.public) || ''
  }

  apply(compiler) {
    // build 模式不打印（vue-cli build 也走 compiler.hooks.done）
    if (process.env.NODE_ENV === 'production') return

    let isFirstCompile = true

    compiler.hooks.done.tap('DevBannerPlugin', () => {
      var write = function (line) {
        process.stdout.write(line + '\n')
      }
      if (isFirstCompile) {
        isFirstCompile = false
        write(DEV_ART)
        write('')
        write('  App running at:')
        write('  ➜ Local:   \x1b[36mhttp://' + this.localHost + ':' + this.port + '\x1b[0m')
        if (this.publicUrl) write('  ➜ Network: \x1b[36mhttp://' + this.publicUrl + '\x1b[0m')
      } else {
        write('✈ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ✨ [▓▓▓▓▓▓▓▓▓▓░] 99%')
      }
    })
  }
}

/**
 * build 完成时打印"打包成功了奥"的 webpack 插件
 */
class BuildBannerPlugin {
  apply(compiler) {
    compiler.hooks.done.tap('BuildBanner', () => {
      if (process.env.NODE_ENV === 'production') {
        console.info(`
                                ¶¶¶¶¶¶¶¶¶               
                              ¶¶          ¶¶            
                ¶¶¶¶¶       ¶¶              ¶¶          
               ¶     ¶    ¶¶     ¶¶    ¶¶     ¶¶        
               ¶     ¶   ¶¶      ¶¶    ¶¶       ¶¶      
               ¶    ¶  ¶¶        ¶¶    ¶¶        ¶¶     
                ¶   ¶   ¶                         ¶¶    
              ¶¶¶¶¶¶¶¶¶¶¶¶                        ¶¶    
             ¶            ¶ ¶¶             ¶¶     ¶¶    
            ¶¶            ¶  ¶¶            ¶¶     ¶¶    
           ¶¶   ¶¶¶¶¶¶¶¶¶¶¶    ¶¶        ¶¶       ¶¶    
           ¶               ¶     ¶¶¶¶¶¶¶         ¶¶     
           ¶¶              ¶                    ¶¶      
            ¶   ¶¶¶¶¶¶¶¶¶¶¶¶                   ¶¶       
            ¶¶           ¶  ¶¶                ¶¶        
             ¶¶¶¶¶¶¶¶¶¶¶     ¶¶            ¶¶          
                                  ¶¶¶¶¶¶¶¶¶¶¶
            打包成功了奥，去上线吧
        `)
      }
    })
  }
}

module.exports = {
  DevBannerPlugin,
  BuildBannerPlugin
}
