import axios from 'axios';
import type { AxiosRequestConfig } from 'axios';
import { useAdminStore } from '@/stores/admin';
import { useUserStore } from '@/stores/user';

const service = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 60000
});

service.interceptors.request.use(
  (config) => {
    const url = config.url || '';
    const adminStore = useAdminStore();
    const userStore = useUserStore();
    // Admin endpoints or admin-only context
    if (url.startsWith('/admin/') || url === '/user/login' || url === '/user/logout' || (adminStore.token && !userStore.token)) {
      if (adminStore.token) {
        config.headers.Authorization = adminStore.token;
      }
    } else {
      if (userStore.token) {
        config.headers.Authorization = userStore.token;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

service.interceptors.response.use(
  (response) => {
    // Only check JSON responses with code field
    const data = response.data;
    if (data && typeof data === 'object' && data.code === 300) {
      const adminStore = useAdminStore();
      const userStore = useUserStore();
      adminStore.logout();
      userStore.logout();
      window.location.href = location.origin + '/admin/login';
      return Promise.reject(new Error(data.message || '登录已过期'));
    }
    // Return the full API body { code, message, data }
    return data;
  },
  (error) => {
    // HTTP error (4xx/5xx) - don't auto-logout, let component handle
    return Promise.reject(error);
  }
);

/**
 * 发送 GET 请求
 * @param {string} url - 请求路径
 * @param {object} params - 查询参数
 * @param {AxiosRequestConfig} config - 额外配置
 * @returns {Promise<any>} 响应数据
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function get(url: string, params: Record<string, any> = {}, config?: AxiosRequestConfig) {
  return service.get(url, { params, ...config });
}

/**
 * 发送 POST 请求
 * @param {string} url - 请求路径
 * @param {any} data - 请求体
 * @param {AxiosRequestConfig} config - 额外配置
 * @returns {Promise<any>} 响应数据
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function post(url: string, data: any = {}, config?: AxiosRequestConfig) {
  const contentType = config?.headers?.['Content-Type'];
  if (contentType === 'application/x-www-form-urlencoded') {
    return service.post(url, new URLSearchParams(data).toString(), config);
  }
  return service.post(url, data, config);
}

/**
 * 上传文件（multipart/form-data）
 * @param {string} url - 请求路径
 * @param {FormData} formData - 表单数据
 * @param {AxiosRequestConfig} config - 额外配置
 * @returns {Promise<any>} 响应数据
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function upload(url: string, formData: FormData, config?: AxiosRequestConfig) {
  return service.post(url, formData, {
    ...config,
    headers: { 'Content-Type': 'multipart/form-data', ...config?.headers }
  });
}

/**
 * 七牛云直传文件
 * @param {string} url - 七牛上传地址
 * @param {FormData} formData - 表单数据
 * @param {AxiosRequestConfig} config - 额外配置
 * @returns {Promise<any>} 响应数据
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function uploadQiniu(url: string, formData: FormData, config?: AxiosRequestConfig) {
  return service.post(url, formData, {
    ...config,
    headers: { 'Content-Type': 'multipart/form-data', ...config?.headers }
  });
}

export default service;
