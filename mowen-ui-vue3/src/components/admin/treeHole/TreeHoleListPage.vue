<template>
  <div>
    <el-table :data="treeHoles" border>
      <el-table-column prop="id" label="ID" width="55" align="center" />
      <el-table-column prop="message" label="留言内容" align="center" />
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
   * 留言管理页面
   * @description 树洞留言列表查询与删除
   * @author ZhangShuang
   * @date 2026-12-29
   */
  import { reactive, ref, onMounted } from 'vue';
  import { listTreeHoles, deleteTreeHole } from '@/api/admin/treeHole';
  import { ElMessage, ElMessageBox } from 'element-plus';

  const query = reactive({ current: 1, size: 10, total: 0 });
  const treeHoles = ref<any[]>([]);

  /**
   * 获取留言列表
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function getData() {
    const res = await listTreeHoles(query);
    treeHoles.value = res.data?.records || [];
    query.total = res.data?.total || 0;
  }

  /**
   * 删除留言
   * @param {object} row - 留言行数据
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function handleDelete(row: any) {
    await ElMessageBox.confirm('确认删除？', '提示');
    await deleteTreeHole({ id: row.id });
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
