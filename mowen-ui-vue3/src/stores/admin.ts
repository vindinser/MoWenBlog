import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { get } from '@/utils/request';
import { adminLogin } from '@/api/admin/auth';
import { encrypt } from '@/utils/crypto';

/**
 * 管理员状态 Store
 * @description 管理管理员登录态、Token、个人信息，持久化到 localStorage
 * @author ZhangShuang
 * @date 2026-12-29
 */
export const useAdminStore = defineStore('admin', () => {
  const token = ref(localStorage.getItem('adminToken') || '');
  const adminInfo = ref(JSON.parse(localStorage.getItem('currentAdmin') || '{}'));

  const isBoss = computed(() => adminInfo.value.isBoss);
  const username = computed(() => adminInfo.value.username || '');
  const avatar = computed(() => adminInfo.value.avatar || '');
  const adminId = computed(() => adminInfo.value.id);

  /**
   * 设置管理员信息并持久化
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function setAdmin(data: any) {
    token.value = data.accessToken;
    adminInfo.value = data;
    localStorage.setItem('adminToken', data.accessToken);
    localStorage.setItem('currentAdmin', JSON.stringify(data));
  }

  /**
   * 清除管理员登录态
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function logout() {
    token.value = '';
    adminInfo.value = {};
    localStorage.removeItem('adminToken');
    localStorage.removeItem('currentAdmin');
  }

  /**
   * 管理员登录
   * @param {string} account - 账号
   * @param {string} password - 明文密码
   * @returns {Promise<object>} 登录结果
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function login(account: string, password: string) {
    const res = await adminLogin({
      account,
      password: encrypt(password)
    });
    if (res.data) {
      setAdmin(res.data);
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
    adminInfo,
    isBoss,
    username,
    avatar,
    adminId,
    setAdmin,
    logout,
    login,
    logoutApi
  };
});
