import { post, get } from '@/utils/request';

/**
 * 管理员登录
 * @param {{ account: string; password: string }} data - 账号密码
 * @returns {Promise<object>} 登录结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function adminLogin(data: { account: string; password: string }) {
  return post('/user/login', { ...data, isAdmin: true }, {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
  });
}

/**
 * 管理员退出登录
 * @returns {Promise<object>} 退出结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function adminLogout() {
  return get('/user/logout');
}
