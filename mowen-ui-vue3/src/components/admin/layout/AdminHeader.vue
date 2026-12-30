<template>
  <header class="admin-header">
    <div class="header-left">
      <div class="logo-mark">M</div>
      <div class="logo-text">
        MOWEN<span>后台管理</span>
      </div>
    </div>

    <div class="header-right">
      <div class="header-action" @click="goHome">
        <el-icon><HomeFilled /></el-icon>
        <span>首页</span>
      </div>
      <div class="header-divider" />
      <el-dropdown placement="bottom-end" trigger="click">
        <div class="user-chip">
          <el-avatar :size="34" :src="adminStore.avatar" />
          <span class="user-name">{{ adminStore.username || '管理员' }}</span>
          <el-icon class="user-arrow"><ArrowDown /></el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item @click="handleLogout">
              <el-icon><SwitchButton /></el-icon>
              退出登录
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </header>
</template>

<script setup lang="ts">
  /**
   * 后台顶部导航栏
   * @description 展示站点标识、首页入口与管理员用户下拉菜单
   * @author ZhangShuang
   * @date 2026-12-29
   */
  import { useRouter } from 'vue-router';
  import { useAdminStore } from '@/stores/admin';
  import { HomeFilled, ArrowDown, SwitchButton } from '@element-plus/icons-vue';

  const router = useRouter();
  const adminStore = useAdminStore();

  /**
   * 跳转到首页
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function goHome() {
    router.push({ path: '/' });
  }

  /**
   * 退出登录并跳转首页
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function handleLogout() {
    await adminStore.logoutApi();
    router.push({ path: '/' });
  }
</script>

<style scoped>
  .admin-header {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    height: 70px;
    padding: 0 28px;
    background: rgba(255, 255, 255, 0.85);
    backdrop-filter: blur(12px);
    box-shadow: 0 1px 0 #eef0f5, 0 4px 16px rgba(31, 41, 55, 0.04);
    z-index: 200;
  }

  .header-left {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .logo-mark {
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: #fff;
    font-weight: 700;
    font-size: 18px;
    box-shadow: 0 6px 14px rgba(102, 126, 234, 0.35);
  }

  .logo-text {
    display: flex;
    align-items: baseline;
    gap: 8px;
    font-size: 18px;
    font-weight: 700;
    letter-spacing: 1px;
    background: linear-gradient(135deg, #667eea, #764ba2);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }

  .logo-text span {
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0;
    color: var(--app-text-secondary);
    -webkit-text-fill-color: var(--app-text-secondary);
  }

  .header-right {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .header-action {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 8px 12px;
    border-radius: 10px;
    font-size: 14px;
    color: var(--app-text-secondary);
    cursor: pointer;
    transition: background 0.2s, color 0.2s;
  }

  .header-action:hover {
    background: var(--app-primary-light);
    color: var(--app-primary);
  }

  .header-divider {
    width: 1px;
    height: 22px;
    background: var(--app-border);
  }

  .user-chip {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 5px 10px;
    border-radius: 999px;
    cursor: pointer;
    transition: background 0.2s;
  }

  .user-chip:hover {
    background: #f5f7ff;
  }

  .user-chip :deep(.el-avatar) {
    box-shadow: 0 0 0 2px #fff, 0 0 0 3.5px #e0e7ff;
  }

  .user-name {
    font-size: 14px;
    font-weight: 500;
    color: var(--app-text);
  }

  .user-arrow {
    font-size: 12px;
    color: var(--app-text-secondary);
  }
</style>
