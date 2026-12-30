<template>
  <div>
    <div class="handle-box">
      <el-select v-model="query.recommendStatus" placeholder="是否推荐" style="width: 120px" class="mrb10">
        <el-option label="是" :value="true" />
        <el-option label="否" :value="false" />
      </el-select>
      <el-select v-model="query.viewType" placeholder="访问类型" style="width: 120px" class="mrb10">
        <el-option label="公开" value="public" />
        <el-option label="登录" value="login" />
        <el-option label="用户等级" value="userLv" />
        <el-option label="密码" value="password" />
      </el-select>
      <el-select v-model="query.sortId" placeholder="请选择分类" style="width: 140px" class="mrb10">
        <el-option v-for="item in sorts" :key="item.id" :label="item.sortName" :value="item.id" />
      </el-select>
      <el-select v-model="query.labelId" placeholder="请选择标签" style="width: 140px" class="mrb10">
        <el-option v-for="item in labelsTemp" :key="item.id" :label="item.labelName" :value="item.id" />
      </el-select>
      <el-input v-model="query.searchKey" placeholder="文章标题" class="handle-input mrb10" />
      <el-button type="primary" @click="searchArticles">搜索</el-button>
      <el-button @click="clearSearch">清除参数</el-button>
      <el-button type="primary" @click="$router.push({ path: '/admin/article/edit' })">新增文章</el-button>
    </div>
    <el-table :data="articles" border class="table">
      <el-table-column prop="id" label="ID" width="55" align="center" />
      <el-table-column prop="username" label="作者" align="center" />
      <el-table-column prop="articleTitle" label="文章标题" align="center" />
      <el-table-column prop="sort.sortName" label="分类" align="center" />
      <el-table-column prop="label.labelName" label="标签" align="center" />
      <el-table-column prop="viewCount" label="浏览量" align="center" />
      <el-table-column prop="likeCount" label="点赞数" align="center" />
      <el-table-column label="访问类型" align="center">
        <template #default="{ row }">
          <el-tag v-if="row.viewType === 'public'">公开</el-tag>
          <el-tag v-else-if="row.viewType === 'login'">登录</el-tag>
          <el-tag v-else-if="row.viewType === 'userLv'">用户等级</el-tag>
          <el-tag v-else>密码</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="封面" align="center">
        <template #default="{ row }">
          <el-image lazy :src="row.articleCover" fit="cover" class="table-td-thumb" />
        </template>
      </el-table-column>
      <el-table-column label="是否启用评论" align="center">
        <template #default="{ row }">
          <el-tag :type="row.commentStatus === false ? 'danger' : 'success'">
            {{ row.commentStatus === false ? '否' : '是' }}
          </el-tag>
          <el-switch
            v-model="row.commentStatus"
            @change="changeStatus(row, 'commentStatus')"
            style="margin-left: 5px"
          />
        </template>
      </el-table-column>
      <el-table-column label="是否推荐" align="center">
        <template #default="{ row }">
          <el-tag :type="row.recommendStatus === false ? 'danger' : 'success'">
            {{ row.recommendStatus === false ? '否' : '是' }}
          </el-tag>
          <el-switch
            v-model="row.recommendStatus"
            @change="changeStatus(row, 'recommendStatus')"
            style="margin-left: 5px"
          />
        </template>
      </el-table-column>
      <el-table-column prop="commentCount" label="评论数" align="center" />
      <el-table-column prop="createTime" label="创建时间" align="center" />
      <el-table-column prop="updateTime" label="最终修改时间" align="center" />
      <el-table-column label="操作" width="180" align="center">
        <template #default="{ row }">
          <el-button @click="handleEdit(row)">编辑</el-button>
          <el-button type="danger" @click="handleDelete(row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <div class="pagination">
      <el-pagination
        v-model:current-page="query.current"
        :page-size="query.size"
        :total="query.total"
        layout="total, prev, pager, next"
        :pager-count="5"
        @current-change="getData"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
  /**
   * 文章列表管理页面
   * @description 文章列表查询、筛选、状态切换、编辑跳转与删除
   * @author ZhangShuang
   * @date 2026-12-29
   */
  import { reactive, ref, watch, onMounted } from 'vue';
  import { useRouter } from 'vue-router';
  import { listArticles, changeArticleStatus, deleteArticle, getSortAndLabel } from '@/api/admin/article';
  import { ElMessage, ElMessageBox } from 'element-plus';

  const router = useRouter();

  const query = reactive({
    current: 1,
    size: 10,
    total: 0,
    searchKey: '',
    recommendStatus: null as boolean | null,
    viewType: null as string | null,
    sortId: null as number | null,
    labelId: null as number | null
  });
  const articles = ref<any[]>([]);
  const sorts = ref<any[]>([]);
  const labels = ref<any[]>([]);
  const labelsTemp = ref<any[]>([]);

  watch(() => query.sortId, (newVal) => {
    query.labelId = null;
    if (newVal && labels.value.length) {
      labelsTemp.value = labels.value.filter(l => l.sortId === newVal);
    }
  });

  /**
   * 获取文章列表
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function getData() {
    const res = await listArticles(query);
    articles.value = res.data?.records || [];
    query.total = res.data?.total || 0;
  }

  /**
   * 获取分类与标签列表
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function getSortAndLabelData() {
    const res = await getSortAndLabel();
    if (res.data) {
      sorts.value = res.data.sorts || [];
      labels.value = res.data.labels || [];
    }
  }

  /**
   * 搜索文章
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function searchArticles() {
    query.current = 1;
    getData();
  }

  /**
   * 清除搜索条件
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function clearSearch() {
    Object.assign(query, {
      current: 1,
      total: 0,
      searchKey: '',
      recommendStatus: null,
      sortId: null,
      labelId: null,
      viewType: null
    });
    getData();
  }

  /**
   * 切换文章状态（评论/推荐）
   * @param {object} row - 文章行数据
   * @param {string} field - 状态字段名
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function changeStatus(row: any, field: string) {
    await changeArticleStatus({ articleId: row.id, [field]: row[field] });
    ElMessage.success('修改成功！');
  }

  /**
   * 删除文章
   * @param {object} row - 文章行数据
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function handleDelete(row: any) {
    await ElMessageBox.confirm('确认删除？', '提示');
    await deleteArticle({ id: row.id });
    ElMessage.success('删除成功！');
    query.current = 1;
    getData();
  }

  /**
   * 跳转文章编辑页
   * @param {object} row - 文章行数据
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function handleEdit(row: any) {
    router.push({ path: '/admin/article/edit', query: { id: row.id } });
  }

  onMounted(() => {
    getData();
    getSortAndLabelData();
  });
</script>

<style scoped>
  .handle-box {
    margin-bottom: 20px;
  }

  .handle-input {
    width: 160px;
    display: inline-block;
  }

  .table {
    width: 100%;
    font-size: 14px;
  }

  .mrb10 {
    margin-right: 10px;
    margin-bottom: 10px;
  }

  .table-td-thumb {
    display: block;
    margin: auto;
    width: 40px;
    height: 40px;
  }

  .pagination {
    margin: 20px 0;
    text-align: right;
  }
</style>
