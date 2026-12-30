import { get, post } from '@/utils/request';

/**
 * 获取配置列表
 * @returns {Promise<object>} 配置列表
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function listConfig() {
  return get('/sysConfig/listConfig');
}

/**
 * 新增或更新配置
 * @param {object} data - 配置数据
 * @returns {Promise<object>} 保存结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function saveOrUpdateConfig(data: any) {
  return post('/sysConfig/saveOrUpdateConfig', data);
}

/**
 * 删除配置
 * @param {{ id: number }} params - 配置 ID
 * @returns {Promise<object>} 删除结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function deleteConfig(params: { id: number }) {
  return get('/sysConfig/deleteConfig', params);
}
