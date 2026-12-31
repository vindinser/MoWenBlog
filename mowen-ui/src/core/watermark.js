/**
 * 全局水印
 * @description canvas 生成水印图 → data URL → body::after 伪元素背景平铺
 * @param {string} text - 水印文字
 */
function setWatermark(text) {
  if (!text) return

  const canvas = document.createElement('canvas')
  canvas.width = 300
  canvas.height = 200
  const ctx = canvas.getContext('2d')

  ctx.rotate(-15 * Math.PI / 180)
  ctx.font = '16px Microsoft YaHei, sans-serif'
  ctx.fillStyle = 'rgba(0, 0, 0, 0.08)'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, 150, 100)

  const url = canvas.toDataURL('image/png')

  let styleId = 'mowen-watermark-style'
  let style = document.getElementById(styleId)
  if (!style) {
    style = document.createElement('style')
    style.id = styleId
    document.head.appendChild(style)
  }
  style.textContent = `
    body::after {
      content: '';
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: url(${url}) repeat;
      pointer-events: none;
      z-index: 9999;
    }
  `
}

module.exports = { setWatermark }
