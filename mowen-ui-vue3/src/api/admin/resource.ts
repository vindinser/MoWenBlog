import { get, post, upload } from '@/utils/request';

/**
 * 获取资源列表
 * @param {object} params - 分页与筛选参数
 * @returns {Promise<object>} 资源列表
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function listResource(params: any) {
  return post('/resource/listResource', params);
}

/**
 * 删除资源
 * @param {{ path: string }} params - 资源路径
 * @returns {Promise<object>} 删除结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function deleteResource(params: { path: string }) {
  return post('/resource/deleteResource', params);
}

/**
 * 修改资源状态
 * @param {{ id: number; flag: boolean }} params - 状态参数
 * @returns {Promise<object>} 修改结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function changeResourceStatus(params: { id: number; flag: boolean }) {
  return get('/resource/changeResourceStatus', params);
}

/**
 * 上传资源文件
 * @param {FormData} formData - 上传表单数据
 * @returns {Promise<object>} 上传结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function uploadResource(formData: FormData) {
  return upload('/resource/upload', formData);
}

/**
 * 获取七牛云上传凭证
 * @param {{ key: string }} params - 上传路径 key
 * @returns {Promise<object>} 上传凭证
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function getQiniuToken(params: { key: string }) {
  return get('/qiniu/getUpToken', params);
}
