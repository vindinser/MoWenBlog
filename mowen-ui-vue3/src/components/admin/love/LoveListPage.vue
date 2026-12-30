<template>
  <div>
    <div class="handle-box">
      <el-select
        v-model="query.status"
        placeholder="状态"
        style="width: 120px; margin-right: 10px; margin-bottom: 10px"
      >
        <el-option label="启用" :value="true" />
        <el-option label="禁用" :value="false" />
      </el-select>
      <el-button type="primary" @click="search">搜索</el-button>
    </div>
    <el-table :data="loves" border>
      <el-table-column prop="id" label="ID" width="55" align="center" />
      <el-table-column prop="userId" label="用户ID" align="center" />
      <el-table-column prop="manName" label="男生昵称" align="center" />
      <el-table-column prop="womanName" label="女生昵称" align="center" />
      <el-table-column label="背景封面" align="center">
        <template #default="{ row }">
          <el-image lazy :src="row.bgCover" fit="cover" style="width: 40px; height: 40px" />
        </template>
      </el-table-column>
      <el-table-column label="男生头像" align="center">
        <template #default="{ row }">
          <el-image lazy :src="row.manCover" fit="cover" style="width: 40px; height: 40px" />
        </template>
      </el-table-column>
      <el-table-column label="女生头像" align="center">
        <template #default="{ row }">
          <el-image lazy :src="row.womanCover" fit="cover" style="width: 40px; height: 40px" />
        </template>
      </el-table-column>
      <el-table-column label="状态" align="center">
        <template #default="{ row }">
          <el-tag :type="row.status === false ? 'danger' : 'success'">
            {{ row.status === false ? '禁用' : '启用' }}
          </el-tag>
          <el-switch v-model="row.status" @change="changeStatus(row)" style="margin-left: 5px" />
        </template>
      </el-table-column>
      <el-table-column prop="timing" label="计时" align="center" />
      <el-table-column prop="countdownTitle" label="倒计时标题" align="center" />
      <el-table-column prop="countdownTime" label="倒计时时间" align="center" />
      <el-table-column prop="familyInfo" label="额外信息" align="center" show-overflow-tooltip />
      <el-table-column prop="createTime" label="创建时间" align="center" />
      <el-table-column prop="updateTime" label="最终修改时间" align="center" />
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
   * 表白墙管理页面
   * @description 表白记录列表查询、状态切换与删除
   * @author ZhangShuang
   * @date 2026-12-29
   */
  import { reactive, ref, onMounted } from 'vue';
  import { listFamily, deleteFamily, changeLoveStatus } from '@/api/admin/family';
  import { ElMessage, ElMessageBox } from 'element-plus';

  const query = reactive({ current: 1, size: 10, total: 0, status: null as boolean | null });
  const loves = ref<any[]>([]);

  /**
   * 获取表白墙列表
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function getData() {
    const res = await listFamily(query);
    loves.value = res.data?.records || [];
    query.total = res.data?.total || 0;
  }

  /**
   * 搜索表白墙记录
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function search() {
    query.current = 1;
    getData();
  }

  /**
   * 切换表白墙状态
   * @param {object} item - 表白墙行数据
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function changeStatus(item: any) {
    await changeLoveStatus({ id: item.id, flag: item.status });
    ElMessage.success('修改成功！');
  }

  /**
   * 删除表白墙记录
   * @param {object} row - 表白墙行数据
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function handleDelete(row: any) {
    await ElMessageBox.confirm('确认删除资源？', '提示');
    await deleteFamily({ id: row.id });
    ElMessage.success('删除成功！');
    query.current = 1;
    getData();
  }

  onMounted(getData);
</script>

<style scoped>
  .handle-box {
    margin-bottom: 20px;
  }

  .pagination {
    margin: 20px 0;
    text-align: right;
  }
</style>
