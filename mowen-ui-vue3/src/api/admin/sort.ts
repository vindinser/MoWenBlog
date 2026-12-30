import { get, post } from '@/utils/request';

/**
 * 获取分类与标签信息
 * @returns {Promise<object>} 分类与标签数据
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function getSortInfo() {
  return get('/webInfo/getSortInfo');
}

/**
 * 新增分类
 * @param {object} data - 分类数据
 * @returns {Promise<object>} 保存结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function saveSort(data: any) {
  return post('/webInfo/saveSort', data);
}

/**
 * 更新分类
 * @param {object} data - 分类数据
 * @returns {Promise<object>} 更新结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function updateSort(data: any) {
  return post('/webInfo/updateSort', data);
}

/**
 * 删除分类
 * @param {{ id: number }} params - 分类 ID
 * @returns {Promise<object>} 删除结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function deleteSort(params: { id: number }) {
  return get('/webInfo/deleteSort', params);
}

/**
 * 新增标签
 * @param {object} data - 标签数据
 * @returns {Promise<object>} 保存结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function saveLabel(data: any) {
  return post('/webInfo/saveLabel', data);
}

/**
 * 更新标签
 * @param {object} data - 标签数据
 * @returns {Promise<object>} 更新结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function updateLabel(data: any) {
  return post('/webInfo/updateLabel', data);
}

/**
 * 删除标签
 * @param {{ id: number }} params - 标签 ID
 * @returns {Promise<object>} 删除结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function deleteLabel(params: { id: number }) {
  return get('/webInfo/deleteLabel', params);
}
