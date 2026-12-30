import { defineStore } from 'pinia';
import { ref } from 'vue';
import { get } from '@/utils/request';

/**
 * 系统配置 Store
 * @description 管理站点系统配置，持久化到 localStorage
 * @author ZhangShuang
 * @date 2026-12-29
 */
export const useSysConfigStore = defineStore('sysConfig', () => {
  const sysConfig = ref<Record<string, any>>({});

  /**
   * 从接口加载系统配置
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function getSysConfig() {
    const res = await get('/webInfo/getSysConfig');
    if (res.data) {
      sysConfig.value = res.data;
      localStorage.setItem('sysConfig', JSON.stringify(res.data));
    }
  }

  /**
   * 从 localStorage 恢复系统配置
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function restoreFromStorage() {
    const stored = localStorage.getItem('sysConfig');
    if (stored) {
      sysConfig.value = JSON.parse(stored);
    }
  }

  return { sysConfig, getSysConfig, restoreFromStorage };
});
