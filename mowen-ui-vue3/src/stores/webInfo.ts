import { defineStore } from 'pinia';
import { ref } from 'vue';
import { get } from '@/utils/request';

/**
 * 站点信息 Store
 * @description 管理站点展示信息（名称、公告、随机封面等），持久化到 localStorage
 * @author ZhangShuang
 * @date 2026-12-29
 */
export const useWebInfoStore = defineStore('webInfo', () => {
  const webInfo = ref({
    webName: '',
    webTitle: [] as string[],
    notices: [] as string[],
    randomCover: [] as string[],
    randomAvatar: [] as string[],
    randomName: [] as string[],
    footer: '',
    backgroundImage: '',
    avatar: '',
    historyAllCount: 0
  });

  /**
   * 从接口加载站点信息
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function getWebInfo() {
    const res = await get('/webInfo/getWebInfo');
    if (res.data) {
      webInfo.value = {
        ...res.data,
        webTitle: res.data.webTitle?.split('') || [],
        notices: JSON.parse(res.data.notices || '[]'),
        randomCover: JSON.parse(res.data.randomCover || '[]'),
        randomAvatar: JSON.parse(res.data.randomAvatar || '[]'),
        randomName: JSON.parse(res.data.randomName || '[]')
      };
      localStorage.setItem('webInfo', JSON.stringify(webInfo.value));
    }
  }

  /**
   * 从 localStorage 恢复站点信息
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function restoreFromStorage() {
    const stored = localStorage.getItem('webInfo');
    if (stored) {
      webInfo.value = JSON.parse(stored);
    }
  }

  return { webInfo, getWebInfo, restoreFromStorage };
});
