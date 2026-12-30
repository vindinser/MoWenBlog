import { createRouter, createWebHistory } from 'vue-router';
import adminRoutes from './admin';

/**
 * 全局路由实例
 * @description 配置路由与全局前置守卫（基于 localStorage 的 adminToken 鉴权）
 * @author ZhangShuang
 * @date 2026-12-29
 */
const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/admin/welcome' },
    ...adminRoutes,
    { path: '/:pathMatch(.*)*', redirect: '/admin/welcome' }
  ]
});

router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth) {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      next({ path: '/admin/login', query: { redirect: to.fullPath } });
    } else {
      next();
    }
  } else {
    next();
  }
});

export default router;
