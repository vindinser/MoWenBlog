<template>
  <div>
    <div style="margin-bottom: 20px">
      <el-select
        v-if="adminStore.isBoss"
        v-model="query.commentType"
        placeholder="评论来源类型"
        style="margin-right: 10px; margin-bottom: 10px"
      >
        <el-option label="文章评论" value="article" />
        <el-option label="树洞留言" value="message" />
        <el-option label="家庭祝福" value="love" />
        <el-option label="随笔评论" value="jotting" />
      </el-select>
      <el-input
        v-model="query.source"
        placeholder="评论来源标识"
        style="width: 140px; margin-right: 10px; margin-bottom: 10px"
      />
      <el-button type="primary" @click="searchComments">搜索</el-button>
      <el-button @click="clearSearch">清除参数</el-button>
    </div>
    <el-table :data="comments" border>
      <el-table-column prop="id" label="ID" width="55" align="center" />
      <el-table-column prop="source" label="评论来源标识" align="center" />
      <el-table-column prop="type" label="评论来源类型" align="center" />
      <el-table-column prop="userId" label="发表用户ID" align="center" />
      <el-table-column prop="likeCount" label="点赞数" align="center" />
      <el-table-column prop="commentContent" label="评论内容" align="center" />
      <el-table-column prop="commentInfo" label="评论额外信息" align="center" />
      <el-table-column prop="createTime" label="创建时间" align="center" />
      <el-table-column label="操作" width="180" align="center">
        <template #default="{ row }">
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
   * 评论管理页面
   * @description 评论列表查询与删除，支持按来源类型筛选
   * @author ZhangShuang
   * @date 2026-12-29
   */
  import { reactive, ref, onMounted } from 'vue';
  import { useAdminStore } from '@/stores/admin';
  import { listComments, deleteComment } from '@/api/admin/comment';
  import { ElMessage, ElMessageBox } from 'element-plus';

  const adminStore = useAdminStore();

  const query = reactive({
    current: 1,
    size: 10,
    total: 0,
    source: null as string | null,
    commentType: ''
  });
  const comments = ref<any[]>([]);

  /**
   * 获取评论列表
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function getData() {
    const res = await listComments(query);
    comments.value = res.data?.records || [];
    query.total = res.data?.total || 0;
  }

  /**
   * 搜索评论
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function searchComments() {
    query.current = 1;
    getData();
  }

  /**
   * 清除搜索条件
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function clearSearch() {
    query.current = 1;
    query.total = 0;
    query.source = null;
    query.commentType = '';
    getData();
  }

  /**
   * 删除评论
   * @param {object} row - 评论行数据
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function handleDelete(row: any) {
    await ElMessageBox.confirm('删除评论后，所有该评论的回复均不可见。确认删除？', '提示');
    await deleteComment({ id: row.id });
    ElMessage.success('删除成功！');
    query.current = 1;
    getData();
  }

  onMounted(getData);
</script>

<style scoped>
  .pagination {
    margin: 20px 0;
    text-align: right;
  }
</style>
