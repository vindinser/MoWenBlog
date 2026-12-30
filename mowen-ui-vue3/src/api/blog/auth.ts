import { post, get } from '@/utils/request';

/**
 * 用户登录
 * @param {{ account: string; password: string }} data - 账号密码
 * @returns {Promise<object>} 登录结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function userLogin(data: { account: string; password: string }) {
  return post('/user/login', { ...data, isAdmin: false });
}

/**
 * 用户退出登录
 * @returns {Promise<object>} 退出结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function userLogout() {
  return get('/user/logout');
}
