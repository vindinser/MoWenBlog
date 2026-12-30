import { get, post } from '@/utils/request';
import { useAdminStore } from '@/stores/admin';

/**
 * 获取文章列表（按当前管理员身份自动选择站长/管理员接口）
 * @param {object} params - 分页与筛选参数
 * @returns {Promise<object>} 文章列表
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function listArticles(params: any) {
  const adminStore = useAdminStore();
  const url = adminStore.isBoss ? '/admin/article/boss/list' : '/admin/article/user/list';
  return post(url, params);
}

/**
 * 根据 ID 获取文章详情
 * @param {{ id: number }} params - 文章 ID
 * @returns {Promise<object>} 文章详情
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function getArticleById(params: { id: number }) {
  return get('/admin/article/getArticleById', params);
}

/**
 * 保存新文章
 * @param {object} data - 文章数据
 * @returns {Promise<object>} 保存结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function saveArticle(data: any) {
  return post('/article/saveArticle', data);
}

/**
 * 更新文章
 * @param {object} data - 文章数据
 * @returns {Promise<object>} 更新结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function updateArticle(data: any) {
  return post('/article/updateArticle', data);
}

/**
 * 删除文章
 * @param {{ id: number }} params - 文章 ID
 * @returns {Promise<object>} 删除结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function deleteArticle(params: { id: number }) {
  return get('/article/deleteArticle', params);
}

/**
 * 修改文章状态（评论开关/推荐开关）
 * @param {{ articleId: number; commentStatus?: boolean; recommendStatus?: boolean }} params - 状态参数
 * @returns {Promise<object>} 修改结果
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function changeArticleStatus(params: { articleId: number; commentStatus?: boolean; recommendStatus?: boolean }) {
  return get('/admin/article/changeArticleStatus', params);
}

/**
 * 获取分类与标签列表
 * @returns {Promise<object>} 分类与标签数据
 * @author ZhangShuang
 * @date 2026-12-29
 */
export function getSortAndLabel() {
  return get('/webInfo/listSortAndLabel');
}
