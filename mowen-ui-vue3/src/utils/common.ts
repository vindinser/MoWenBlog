/**
 * 判断值是否为空
 * @param {any} value - 待判断的值
 * @returns {boolean} 是否为空
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function isEmpty(value: any): boolean {
  if (typeof value === 'undefined' || value === null) return true;
  if (typeof value === 'string' && value.trim() === '') return true;
  if (Array.isArray(value) && value.length === 0) return true;
  if (typeof value === 'object' && Object.keys(value).length === 0) return true;
  return false;
}

/**
 * 判断是否为移动端
 * @returns {boolean} 是否移动端
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function isMobile(): boolean {
  return /(phone|pad|pod|iPhone|iPod|ios|iPad|Android|Mobile|BlackBerry|IEMobile)/i.test(navigator.userAgent);
}
