import type { RouteRecordRaw } from 'vue-router';

/**
 * 后台管理路由配置
 * @description 定义后台管理布局及所有子页面路由，统一标记 requiresAuth
 * @author ZhangShuang
 * @date 2026-12-29
 */
const adminRoutes: RouteRecordRaw[] = [
  {
    path: '/admin',
    component: () => import('@/components/admin/layout/AdminLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      { path: '', redirect: '/admin/welcome' },
      { path: 'welcome', name: 'AdminWelcome', component: () => import('@/components/admin/welcome/WelcomePage.vue') },
      { path: 'dashboard', name: 'AdminDashboard', component: () => import('@/components/admin/dashboard/DashboardPage.vue') },
      { path: 'webEdit', name: 'AdminWebEdit', component: () => import('@/components/admin/webEdit/WebEditPage.vue') },
      { path: 'user', name: 'AdminUser', component: () => import('@/components/admin/user/UserListPage.vue') },
      { path: 'article', name: 'AdminArticleList', component: () => import('@/components/admin/article/ArticleListPage.vue') },
      { path: 'article/edit', name: 'AdminArticleEdit', component: () => import('@/components/admin/article/ArticleEditPage.vue') },
      { path: 'sort', name: 'AdminSort', component: () => import('@/components/admin/sort/SortListPage.vue') },
      { path: 'config', name: 'AdminConfig', component: () => import('@/components/admin/config/ConfigListPage.vue') },
      { path: 'comment', name: 'AdminComment', component: () => import('@/components/admin/comment/CommentListPage.vue') },
      { path: 'treeHole', name: 'AdminTreeHole', component: () => import('@/components/admin/treeHole/TreeHoleListPage.vue') },
      { path: 'resource', name: 'AdminResource', component: () => import('@/components/admin/resource/ResourceListPage.vue') },
      { path: 'resourcePath', name: 'AdminResourcePath', component: () => import('@/components/admin/resource/ResourcePathListPage.vue') },
      { path: 'love', name: 'AdminLove', component: () => import('@/components/admin/love/LoveListPage.vue') },
    ]
  },
  {
    path: '/admin/login',
    name: 'AdminLogin',
    component: () => import('@/components/admin/login/AdminLogin.vue')
  }
];

export default adminRoutes;
