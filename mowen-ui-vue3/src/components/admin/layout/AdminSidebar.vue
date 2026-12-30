<template>
  <div class="admin-sidebar" :class="{ collapsed: isCollapsed }">
    <div class="collapse-btn" @click="toggleCollapse">
      <el-icon><Menu /></el-icon>
      <span v-show="!isCollapsed">折叠</span>
    </div>
    <el-menu
      :default-active="route.path"
      router
      unique-opened
      background-color="#ebf1f6"
      text-color="#606266"
      active-text-color="#20a0ff"
    >
      <el-menu-item index="/admin/dashboard">
        <el-icon><HomeFilled /></el-icon>
        <span>系统首页</span>
      </el-menu-item>
      <el-menu-item index="/admin/webEdit">
        <el-icon><Tools /></el-icon>
        <span>网站设置</span>
      </el-menu-item>
      <el-menu-item index="/admin/user">
        <el-icon><User /></el-icon>
        <span>用户管理</span>
      </el-menu-item>
      <el-menu-item index="/admin/article">
        <el-icon><Document /></el-icon>
        <span>文章管理</span>
      </el-menu-item>
      <el-menu-item index="/admin/sort">
        <el-icon><Files /></el-icon>
        <span>分类管理</span>
      </el-menu-item>
      <el-menu-item index="/admin/config">
        <el-icon><Setting /></el-icon>
        <span>配置管理</span>
      </el-menu-item>
      <el-menu-item index="/admin/comment">
        <el-icon><ChatDotRound /></el-icon>
        <span>评论管理</span>
      </el-menu-item>
      <el-menu-item index="/admin/treeHole">
        <el-icon><ChatLineRound /></el-icon>
        <span>留言管理</span>
      </el-menu-item>
      <el-menu-item index="/admin/resource">
        <el-icon><Paperclip /></el-icon>
        <span>资源管理</span>
      </el-menu-item>
      <el-menu-item index="/admin/resourcePath">
        <el-icon><Wallet /></el-icon>
        <span>资源聚合</span>
      </el-menu-item>
      <el-menu-item index="/admin/love">
        <el-icon><Sugar /></el-icon>
        <span>表白墙</span>
      </el-menu-item>
    </el-menu>
  </div>
</template>

<script setup lang="ts">
  /**
   * 后台侧边栏菜单
   * @description 展示后台各管理模块菜单入口，支持折叠/展开
   * @author ZhangShuang
   * @date 2026-12-29
   */
  import { ref } from 'vue';
  import { useRoute } from 'vue-router';
  import { Menu, HomeFilled, Tools, User, Document, Files, Setting, ChatDotRound, ChatLineRound, Paperclip, Wallet, Sugar } from '@element-plus/icons-vue';

  const route = useRoute();
  const isCollapsed = ref(false);

  /**
   * 切换侧边栏折叠状态
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function toggleCollapse() {
    isCollapsed.value = !isCollapsed.value;
  }
</script>

<style scoped>
  .admin-sidebar {
    display: block;
    position: absolute;
    left: 0;
    top: 70px;
    bottom: 0;
    overflow-y: auto;
    width: 130px;
    user-select: none;
    overflow-x: hidden;
    transition: width 0.3s ease-in-out;
    z-index: 100;
    background-color: #ebf1f6;
  }

  .admin-sidebar.collapsed {
    width: 44px;
  }

  .admin-sidebar::-webkit-scrollbar {
    width: 0;
  }

  .collapse-btn {
    color: rgb(96, 98, 102);
    cursor: pointer;
    background-color: #ebf1f6;
    display: flex;
    align-items: center;
    padding: 14px;
    font-size: 15px;
  }

  .sidebar :deep(.el-menu-item) {
    padding: 0 10px !important;
  }
</style>
