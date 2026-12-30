import { defineStore } from 'pinia';
import { ref } from 'vue';

/**
 * 应用布局状态 Store
 * @description 管理侧边栏折叠等全局布局状态，持久化到 localStorage
 * @author ZhangShuang
 * @date 2026-12-29
 */
export const useAppStore = defineStore('app', () => {
  const sidebarCollapsed = ref(localStorage.getItem('sidebarCollapsed') === '1');

  /**
   * 切换侧边栏折叠状态
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function toggleSidebar() {
    sidebarCollapsed.value = !sidebarCollapsed.value;
    localStorage.setItem('sidebarCollapsed', sidebarCollapsed.value ? '1' : '0');
  }

  return { sidebarCollapsed, toggleSidebar };
});
