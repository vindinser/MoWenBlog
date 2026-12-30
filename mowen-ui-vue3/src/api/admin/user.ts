import { get, post } from '@/utils/request';

/**
 * 获取用户列表
 * @param {object} params - 分页与筛选参数
 * @returns {Promise<object>} 用户列表
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function listUsers(params: any) {
  return post('/admin/user/list', params);
}

/**
 * 修改用户状态（启用/禁用）
 * @param {{ userId: number; flag: boolean }} params - 状态参数
 * @returns {Promise<object>} 修改结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function changeUserStatus(params: { userId: number; flag: boolean }) {
  return get('/admin/user/changeUserStatus', params);
}

/**
 * 修改用户赞赏信息
 * @param {{ userId: number; admire: string }} params - 赞赏参数
 * @returns {Promise<object>} 修改结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function changeUserAdmire(params: { userId: number; admire: string }) {
  return get('/admin/user/changeUserAdmire', params);
}

/**
 * 修改用户类型
 * @param {{ userId: number; userType: number }} params - 类型参数
 * @returns {Promise<object>} 修改结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function changeUserType(params: { userId: number; userType: number }) {
  return get('/admin/user/changeUserType', params);
}

/**
 * 修改用户等级
 * @param {{ userId: number; userLv: number }} params - 等级参数
 * @returns {Promise<object>} 修改结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function changeUserLv(params: { userId: number; userLv: number }) {
  return get('/admin/user/changeUserLv', params);
}
