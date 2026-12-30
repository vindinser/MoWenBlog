import { get, post } from '@/utils/request';
import { useAdminStore } from '@/stores/admin';

/**
 * 获取评论列表（按当前管理员身份自动选择站长/管理员接口）
 * @param {object} params - 分页与筛选参数
 * @returns {Promise<object>} 评论列表
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function listComments(params: any) {
  const adminStore = useAdminStore();
  const url = adminStore.isBoss ? '/admin/comment/boss/list' : '/admin/comment/user/list';
  return post(url, params);
}

/**
 * 删除评论
 * @param {{ id: number }} params - 评论 ID
 * @returns {Promise<object>} 删除结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function deleteComment(params: { id: number }) {
  const adminStore = useAdminStore();
  const url = adminStore.isBoss ? '/admin/comment/boss/deleteComment' : '/admin/comment/user/deleteComment';
  return get(url, params);
}
