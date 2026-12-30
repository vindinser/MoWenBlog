<template>
  <div class="welcome-page">
    <div class="welcome-card">
      <div class="card-glow" />
      <div class="card-orb orb-a" />
      <div class="card-orb orb-b" />

      <div class="welcome-badge">
        <span class="badge-dot" />
        MOWEN ADMIN
      </div>

      <h1 class="welcome-title">
        <span>欢</span>
        <span>迎</span>
        <span>光</span>
        <span>临</span>
      </h1>
      <p class="welcome-sub">
        {{ greeting }}，{{ adminStore.username || '管理员' }} · 欢迎使用 MOWEN 后台管理系统
      </p>

      <div class="quick-grid">
        <router-link
          v-for="(item, index) in quickLinks"
          :key="item.path"
          :to="item.path"
          class="quick-card"
          :class="`hue-${item.hue}`"
        >
          <span class="quick-index">{{ String(index + 1).padStart(2, '0') }}</span>
          <div class="quick-icon">
            <el-icon><component :is="item.icon" /></el-icon>
          </div>
          <div class="quick-meta">
            <div class="quick-title">{{ item.title }}</div>
            <div class="quick-desc">{{ item.desc }}</div>
          </div>
          <el-icon class="quick-arrow"><ArrowRight /></el-icon>
        </router-link>
      </div>

      <div class="welcome-footer">
        <span class="footer-line" />
        MOWEN Blog &copy; 2026
        <span class="footer-line" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  /**
   * 后台欢迎页
   * @description 展示欢迎标题、时间问候与常用功能快捷入口
   * @author ZhangShuang
   * @date 2026-12-29
   */
  import { computed, markRaw } from 'vue';
  import { useAdminStore } from '@/stores/admin';
  import { Odometer, Document, User, Tools, ArrowRight } from '@element-plus/icons-vue';

  const adminStore = useAdminStore();

  const quickLinks = [
    { path: '/admin/dashboard', title: '系统首页', desc: '查看访问统计与数据看板', icon: markRaw(Odometer), hue: 'indigo' },
    { path: '/admin/article', title: '文章管理', desc: '编辑、发布与管理文章', icon: markRaw(Document), hue: 'violet' },
    { path: '/admin/user', title: '用户管理', desc: '管理用户状态与等级', icon: markRaw(User), hue: 'sky' },
    { path: '/admin/webEdit', title: '网站设置', desc: '配置站点基础信息', icon: markRaw(Tools), hue: 'emerald' }
  ];

  const greeting = computed(() => {
    const hour = new Date().getHours();
    if (hour < 6) return '夜深了';
    if (hour < 12) return '上午好';
    if (hour < 14) return '中午好';
    if (hour < 18) return '下午好';
    return '晚上好';
  });
</script>

<style scoped>
  .welcome-page {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100%;
  }

  .welcome-card {
    position: relative;
    width: 100%;
    max-width: 740px;
    padding: 50px 46px 30px;
    border-radius: 26px;
    background:
      radial-gradient(rgba(99, 102, 241, 0.06) 1px, transparent 1px) 0 0 / 22px 22px,
      linear-gradient(160deg, #ffffff 0%, #fbfcff 100%);
    box-shadow: 0 26px 70px rgba(31, 41, 55, 0.12);
    border: 1px solid rgba(238, 240, 245, 0.9);
    text-align: center;
    overflow: hidden;
    animation: cardIn 0.5s cubic-bezier(0.23, 1, 0.32, 1);
  }

  @keyframes cardIn {
    from { opacity: 0; transform: translateY(20px) scale(0.98); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }

  /* 顶部渐变光条 */
  .card-glow {
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 180px;
    height: 4px;
    border-radius: 0 0 4px 4px;
    background: linear-gradient(90deg, #667eea, #764ba2, #a855f7);
  }

  .card-orb {
    position: absolute;
    border-radius: 50%;
    pointer-events: none;
  }

  .orb-a {
    width: 280px;
    height: 280px;
    top: -120px;
    right: -100px;
    background: radial-gradient(circle, rgba(102, 126, 234, 0.15), transparent 68%);
  }

  .orb-b {
    width: 240px;
    height: 240px;
    bottom: -110px;
    left: -90px;
    background: radial-gradient(circle, rgba(168, 85, 247, 0.13), transparent 68%);
  }

  .welcome-badge {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 6px 15px;
    margin-bottom: 20px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 2px;
    color: var(--app-primary-dark);
    background: var(--app-primary-light);
    border: 1px solid #ddd6fe;
  }

  .badge-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--app-primary);
    box-shadow: 0 0 0 0 rgba(99, 102, 241, 0.5);
    animation: pulseDot 1.8s ease-out infinite;
  }

  @keyframes pulseDot {
    0% { box-shadow: 0 0 0 0 rgba(99, 102, 241, 0.5); }
    70% { box-shadow: 0 0 0 6px rgba(99, 102, 241, 0); }
    100% { box-shadow: 0 0 0 0 rgba(99, 102, 241, 0); }
  }

  .welcome-title {
    margin: 0 0 12px;
    font-size: 56px;
    font-weight: 800;
    line-height: 1.15;
    letter-spacing: 8px;
  }

  .welcome-title span {
    display: inline-block;
    background: linear-gradient(135deg, #667eea, #764ba2);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    animation: floatChar 2.4s ease-in-out infinite;
  }

  .welcome-title span:nth-child(2) {
    animation-delay: 0.25s;
  }

  .welcome-title span:nth-child(3) {
    animation-delay: 0.5s;
  }

  .welcome-title span:nth-child(4) {
    animation-delay: 0.75s;
  }

  @keyframes floatChar {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-6px); }
  }

  .welcome-sub {
    margin: 0 0 34px;
    font-size: 14px;
    color: var(--app-text-secondary);
    letter-spacing: 0.5px;
  }

  .quick-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 14px;
    text-align: left;
    margin-bottom: 30px;
  }

  .quick-card {
    position: relative;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 17px 16px;
    border-radius: 16px;
    background: #fff;
    border: 1px solid var(--app-border);
    text-decoration: none;
    color: inherit;
    transition: all 0.25s ease;
  }

  .quick-card.hue-indigo {
    --hue: #6366f1;
    --hue-bg: #eef2ff;
    --hue-border: #c7d2fe;
    --hue-shadow: rgba(99, 102, 241, 0.2);
  }

  .quick-card.hue-violet {
    --hue: #8b5cf6;
    --hue-bg: #f3e8ff;
    --hue-border: #ddd6fe;
    --hue-shadow: rgba(139, 92, 246, 0.2);
  }

  .quick-card.hue-sky {
    --hue: #0ea5e9;
    --hue-bg: #e0f2fe;
    --hue-border: #bae6fd;
    --hue-shadow: rgba(14, 165, 233, 0.2);
  }

  .quick-card.hue-emerald {
    --hue: #10b981;
    --hue-bg: #d1fae5;
    --hue-border: #a7f3d0;
    --hue-shadow: rgba(16, 185, 129, 0.2);
  }

  .quick-card:hover {
    border-color: var(--hue-border);
    box-shadow: 0 12px 28px var(--hue-shadow);
    transform: translateY(-3px);
  }

  .quick-index {
    position: absolute;
    top: 10px;
    right: 13px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1px;
    color: #d7dbe8;
    transition: color 0.25s;
  }

  .quick-card:hover .quick-index {
    color: var(--hue);
  }

  .quick-icon {
    flex: 0 0 42px;
    width: 42px;
    height: 42px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 13px;
    font-size: 20px;
    color: var(--hue);
    background: var(--hue-bg);
    transition: all 0.25s ease;
  }

  .quick-card:hover .quick-icon {
    background: var(--hue);
    color: #fff;
    box-shadow: 0 6px 14px var(--hue-shadow);
  }

  .quick-meta {
    flex: 1;
    min-width: 0;
  }

  .quick-title {
    font-size: 14px;
    font-weight: 600;
    color: var(--app-text);
    margin-bottom: 3px;
  }

  .quick-desc {
    font-size: 12px;
    color: var(--app-text-muted);
  }

  .quick-arrow {
    font-size: 14px;
    color: var(--app-text-muted);
    transition: transform 0.25s, color 0.25s;
  }

  .quick-card:hover .quick-arrow {
    transform: translateX(3px);
    color: var(--hue);
  }

  .welcome-footer {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    font-size: 12px;
    color: var(--app-text-muted);
    letter-spacing: 0.5px;
  }

  .footer-line {
    width: 34px;
    height: 1px;
    background: #e5e7f0;
  }

  @media (max-width: 640px) {
    .welcome-card {
      padding: 38px 22px 24px;
    }

    .welcome-title {
      font-size: 38px;
      letter-spacing: 3px;
    }

    .quick-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
