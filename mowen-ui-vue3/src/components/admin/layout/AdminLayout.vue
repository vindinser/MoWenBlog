<template>
  <div class="admin-layout">
    <AdminHeader />
    <AdminSidebar />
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
   * @description 组合顶部栏、侧边栏与内容区域
   * @author ZhangShuang
   * @date 2026-12-29
   */
  import AdminHeader from './AdminHeader.vue';
  import AdminSidebar from './AdminSidebar.vue';
  import { onMounted } from 'vue';
  import { useSysConfigStore } from '@/stores/sysConfig';

  const sysConfigStore = useSysConfigStore();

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
  }

  .admin-content-box {
    position: absolute;
    left: 130px;
    right: 0;
    top: 70px;
    bottom: 0;
    transition: left 0.3s ease-in-out;
  }

  .admin-content {
    width: auto;
    height: 100%;
    padding: 30px;
    overflow-y: auto;
  }

  @media screen and (max-width: 550px) {
    .admin-content {
      padding: 5px;
    }
  }
</style>
