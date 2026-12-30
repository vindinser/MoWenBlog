import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { get } from '@/utils/request';
import { userLogin } from '@/api/blog/auth';
import { encrypt } from '@/utils/crypto';

/**
 * 用户状态 Store
 * @description 管理用户登录态、Token、个人信息，持久化到 localStorage
 * @author ZhangShuang
 * @date 2026-12-29
 */
export const useUserStore = defineStore('user', () => {
  const token = ref(localStorage.getItem('userToken') || '');
  const userInfo = ref(JSON.parse(localStorage.getItem('currentUser') || '{}'));

  const isLoggedIn = computed(() => !!token.value);
  const username = computed(() => userInfo.value.username || '');
  const avatar = computed(() => userInfo.value.avatar || '');

  /**
   * 设置用户信息并持久化
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function setUser(data: any) {
    token.value = data.accessToken;
    userInfo.value = data;
    localStorage.setItem('userToken', data.accessToken);
    localStorage.setItem('currentUser', JSON.stringify(data));
  }

  /**
   * 清除用户登录态
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function logout() {
    token.value = '';
    userInfo.value = {};
    localStorage.removeItem('userToken');
    localStorage.removeItem('currentUser');
  }

  /**
   * 用户登录
   * @param {string} account - 账号
   * @param {string} password - 明文密码
   * @returns {Promise<object>} 登录结果
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function login(account: string, password: string) {
    const res = await userLogin({
      account,
      password: encrypt(password)
    });
    if (res.data) {
      setUser(res.data);
    }
    return res;
  }

  /**
   * 调用退出接口并清除登录态
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function logoutApi() {
    try {
      await get('/user/logout');
    } finally {
      logout();
    }
  }

  return {
    token,
    userInfo,
    isLoggedIn,
    username,
    avatar,
    setUser,
    logout,
    login,
    logoutApi
  };
});
