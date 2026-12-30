<template>
  <aside class="admin-sidebar" :class="{ collapsed: appStore.sidebarCollapsed }">
    <div class="sidebar-scroll">
      <el-menu
        :default-active="route.path"
        router
        :collapse="appStore.sidebarCollapsed"
        :collapse-transition="false"
        unique-opened
        background-color="#ffffff"
        text-color="#606266"
        active-text-color="#4f46e5"
      >
        <el-menu-item index="/admin/dashboard">
          <el-icon><HomeFilled /></el-icon>
          <template #title>系统首页</template>
        </el-menu-item>
        <el-menu-item index="/admin/webEdit">
          <el-icon><Tools /></el-icon>
          <template #title>网站设置</template>
        </el-menu-item>
        <el-menu-item index="/admin/user">
          <el-icon><User /></el-icon>
          <template #title>用户管理</template>
        </el-menu-item>
        <el-menu-item index="/admin/article">
          <el-icon><Document /></el-icon>
          <template #title>文章管理</template>
        </el-menu-item>
        <el-menu-item index="/admin/sort">
          <el-icon><Files /></el-icon>
          <template #title>分类管理</template>
        </el-menu-item>
        <el-menu-item index="/admin/config">
          <el-icon><Setting /></el-icon>
          <template #title>配置管理</template>
        </el-menu-item>
        <el-menu-item index="/admin/comment">
          <el-icon><ChatDotRound /></el-icon>
          <template #title>评论管理</template>
        </el-menu-item>
        <el-menu-item index="/admin/treeHole">
          <el-icon><ChatLineRound /></el-icon>
          <template #title>留言管理</template>
        </el-menu-item>
        <el-menu-item index="/admin/resource">
          <el-icon><Paperclip /></el-icon>
          <template #title>资源管理</template>
        </el-menu-item>
        <el-menu-item index="/admin/resourcePath">
          <el-icon><Wallet /></el-icon>
          <template #title>资源聚合</template>
        </el-menu-item>
        <el-menu-item index="/admin/love">
          <el-icon><Sugar /></el-icon>
          <template #title>表白墙</template>
        </el-menu-item>
      </el-menu>
    </div>
  </aside>
</template>

<script setup lang="ts">
  /**
   * 后台侧边栏菜单
   * @description 展示后台各管理模块菜单入口，折叠状态由顶部栏按钮控制
   * @author ZhangShuang
   * @date 2026-12-29
   */
  import { useRoute } from 'vue-router';
  import { useAppStore } from '@/stores/app';
  import {
    HomeFilled,
    Tools,
    User,
    Document,
    Files,
    Setting,
    ChatDotRound,
    ChatLineRound,
    Paperclip,
    Wallet,
    Sugar
  } from '@element-plus/icons-vue';

  const route = useRoute();
  const appStore = useAppStore();
</script>

<style scoped>
  .admin-sidebar {
    position: absolute;
    left: 0;
    top: 70px;
    bottom: 0;
    width: 176px;
    display: flex;
    flex-direction: column;
    background: var(--app-card-bg);
    border-right: 1px solid var(--app-border);
    transition: width 0.3s ease-in-out;
    z-index: 100;
    user-select: none;
    overflow: hidden;
  }

  .admin-sidebar.collapsed {
    width: 68px;
  }

  .sidebar-scroll {
    flex: 1;
    overflow-y: auto;
    overflow-x: hidden;
    padding: 10px 8px;
  }

  .sidebar-scroll::-webkit-scrollbar {
    width: 0;
  }

  .admin-sidebar :deep(.el-menu) {
    border-right: none;
    background: transparent;
  }

  .admin-sidebar :deep(.el-menu--collapse) {
    width: 100%;
  }

  .admin-sidebar :deep(.el-menu-item) {
    height: 44px;
    line-height: 44px;
    margin-bottom: 4px;
    border-radius: 10px;
    font-size: 14px;
    padding: 0 12px !important;
  }

  .admin-sidebar :deep(.el-menu-item:hover) {
    background: #f5f7ff;
  }

  .admin-sidebar :deep(.el-menu-item.is-active) {
    background: linear-gradient(135deg, #eef2ff, #e0e7ff);
    font-weight: 600;
  }

  .admin-sidebar :deep(.el-menu-item .el-icon) {
    font-size: 17px;
  }

  .admin-sidebar.collapsed :deep(.el-menu-item) {
    padding: 0 !important;
    justify-content: center;
  }

  .admin-sidebar.collapsed .sidebar-scroll {
    padding: 10px 6px;
  }
</style>
