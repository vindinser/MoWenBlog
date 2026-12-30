import { get, post } from '@/utils/request';

/**
 * 获取访问统计信息
 * @returns {Promise<object>} 统计信息
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function getHistoryInfo() {
  return get('/webInfo/getHistoryInfo');
}

/**
 * 获取管理员站点信息
 * @returns {Promise<object>} 站点信息
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function getAdminWebInfo() {
  return get('/admin/webInfo/getAdminWebInfo');
}

/**
 * 更新站点信息
 * @param {object} data - 站点信息
 * @returns {Promise<object>} 更新结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function updateWebInfo(data: any) {
  return post('/webInfo/updateWebInfo', data);
}

/**
 * 获取资源聚合列表
 * @param {object} params - 分页与筛选参数
 * @returns {Promise<object>} 资源聚合列表
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function listResourcePath(params: any) {
  return post('/webInfo/listResourcePath', params);
}

/**
 * 新增资源聚合
 * @param {object} data - 资源聚合数据
 * @returns {Promise<object>} 保存结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function saveResourcePath(data: any) {
  return post('/webInfo/saveResourcePath', data);
}

/**
 * 更新资源聚合
 * @param {object} data - 资源聚合数据
 * @returns {Promise<object>} 更新结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function updateResourcePath(data: any) {
  return post('/webInfo/updateResourcePath', data);
}

/**
 * 删除资源聚合
 * @param {{ id: number }} params - 资源聚合 ID
 * @returns {Promise<object>} 删除结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function deleteResourcePath(params: { id: number }) {
  return get('/webInfo/deleteResourcePath', params);
}
