const os = require('os')

/**
 * 探测本机私有 IPv4
 * @description Windows 上 default-gateway 依赖 wmic 命令（Win11 已移除），
 *              会导致 vue-cli 的 Network 地址显示为 unavailable，故改用
 *              os.networkInterfaces() 纯 JS 探测，优先级 192.168 > 10 > 172.16-31
 * @returns {string} 私有 IPv4 地址，找不到时回退 '0.0.0.0'
 */
function detectLanHost() {
  const PREFERRED = [
    /^192\.168\./,
    /^10\./,
    /^172\.(1[6-9]|2\d|3[01])\./
  ]
  const VIRTUAL = /vEthernet|Hyper-V|VirtualBox|VMware|WSL|Docker|Loopback|Bluetooth/i
  const candidates = []
  for (const name of Object.keys(os.networkInterfaces())) {
    if (VIRTUAL.test(name)) continue
    for (const item of os.networkInterfaces()[name]) {
      if (item.family === 'IPv4' && !item.internal) candidates.push(item.address)
    }
  }
  for (const pattern of PREFERRED) {
    const hit = candidates.find(ip => pattern.test(ip))
    if (hit) return hit
  }
  return candidates[0] || '0.0.0.0'
}

module.exports = detectLanHost
