<template>
  <div class="admin-layout">
    <AdminHeader />
    <AdminSidebar />

    <button
      class="sidebar-toggle"
      :class="{ collapsed: appStore.sidebarCollapsed }"
      type="button"
      :title="appStore.sidebarCollapsed ? '展开菜单' : '收起菜单'"
      @click="appStore.toggleSidebar()"
    >
      <el-icon><component :is="toggleIcon" /></el-icon>
    </button>

    <div class="admin-content-box">
      <div class="admin-content">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  /**
   * 后台管理布局壳
   * @description 组合顶部栏、侧边栏、悬浮折叠把手与内容区域
   * @author ZhangShuang
   * @date 2026-12-29
   */
  import AdminHeader from './AdminHeader.vue';
  import AdminSidebar from './AdminSidebar.vue';
  import { computed, onMounted } from 'vue';
  import { useSysConfigStore } from '@/stores/sysConfig';
  import { useAppStore } from '@/stores/app';
  import { ArrowLeft, ArrowRight } from '@element-plus/icons-vue';

  const sysConfigStore = useSysConfigStore();
  const appStore = useAppStore();
  const toggleIcon = computed(() => (appStore.sidebarCollapsed ? ArrowRight : ArrowLeft));

  /**
   * 加载自定义字体
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function getCustomFont() {
    const prefix = sysConfigStore.sysConfig?.webStaticResourcePrefix;
    if (prefix) {
      const font = new FontFace('poetize-font', `url(${prefix}assets/font.woff2)`);
      font.load().then(() => document.fonts.add(font));
    }
  }

  onMounted(getCustomFont);
</script>

<style scoped>
  .admin-layout {
    height: 100vh;
    overflow: hidden;
    background:
      radial-gradient(circle at 12% 8%, rgba(102, 126, 234, 0.1), transparent 34%),
      radial-gradient(circle at 88% 0%, rgba(118, 75, 162, 0.08), transparent 30%),
      var(--app-bg);
  }

  .sidebar-toggle {
    position: absolute;
    top: 86px;
    left: 176px;
    transform: translateX(-50%);
    width: 26px;
    height: 26px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid #e5e7f0;
    border-radius: 50%;
    background: #fff;
    color: var(--app-text-secondary);
    font-size: 12px;
    cursor: pointer;
    box-shadow: 0 2px 8px rgba(31, 41, 55, 0.12), 0 0 0 3px #fff;
    z-index: 150;
    transition: left 0.3s ease-in-out, color 0.2s, background 0.2s, border-color 0.2s;
  }

  .sidebar-toggle.collapsed {
    left: 68px;
  }

  .sidebar-toggle:hover {
    color: var(--app-primary);
    background: var(--app-primary-light);
    border-color: #c7d2fe;
  }

  .admin-content-box {
    position: absolute;
    left: 176px;
    right: 0;
    top: 70px;
    bottom: 0;
    transition: left 0.3s ease-in-out;
  }

  .admin-layout:has(.admin-sidebar.collapsed) .admin-content-box {
    left: 68px;
  }

  .admin-content {
    width: auto;
    height: 100%;
    padding: 24px;
    overflow-y: auto;
  }

  @media screen and (max-width: 550px) {
    .admin-content {
      padding: 10px;
    }
  }
</style>
