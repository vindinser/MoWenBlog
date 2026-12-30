import { get, post } from '@/utils/request';

/**
 * 获取表白墙列表
 * @param {object} params - 分页与筛选参数
 * @returns {Promise<object>} 表白墙列表
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function listFamily(params: any) {
  return post('/family/listFamily', params);
}

/**
 * 删除表白墙记录
 * @param {{ id: number }} params - 记录 ID
 * @returns {Promise<object>} 删除结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function deleteFamily(params: { id: number }) {
  return get('/family/deleteFamily', params);
}

/**
 * 修改表白墙状态
 * @param {{ id: number; flag: boolean }} params - 状态参数
 * @returns {Promise<object>} 修改结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function changeLoveStatus(params: { id: number; flag: boolean }) {
  return get('/family/changeLoveStatus', params);
}
