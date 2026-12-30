import { get, post } from '@/utils/request';

/**
 * 获取留言列表
 * @param {object} params - 分页参数
 * @returns {Promise<object>} 留言列表
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function listTreeHoles(params: any) {
  return post('/admin/treeHole/boss/list', params);
}

/**
 * 删除留言
 * @param {{ id: number }} params - 留言 ID
 * @returns {Promise<object>} 删除结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function deleteTreeHole(params: { id: number }) {
  return get('/webInfo/deleteTreeHole', params);
}
