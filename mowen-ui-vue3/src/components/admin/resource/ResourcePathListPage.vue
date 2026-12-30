<template>
  <div>
    <div class="handle-box">
      <el-select v-model="query.resourceType" placeholder="资源聚合类型" style="width: 200px" class="mrb10">
        <el-option label="友链" value="friendUrl" />
        <el-option label="图片" value="lovePhoto" />
        <el-option label="音乐" value="funny" />
        <el-option label="收藏夹" value="favorites" />
      </el-select>
      <el-select v-model="query.status" placeholder="状态" style="width: 120px" class="mrb10">
        <el-option label="启用" :value="true" />
        <el-option label="禁用" :value="false" />
      </el-select>
      <el-button type="primary" @click="search">搜索</el-button>
      <el-button type="primary" @click="addDialog = true">新增资源聚合</el-button>
    </div>
    <el-table :data="resourcePaths" border>
      <el-table-column prop="id" label="ID" width="55" align="center" />
      <el-table-column prop="title" label="标题" align="center" />
      <el-table-column prop="classify" label="分类" align="center" />
      <el-table-column prop="introduction" label="简介" align="center" />
      <el-table-column label="封面" align="center">
        <template #default="{ row }">
          <el-image lazy :src="row.cover" fit="cover" class="table-td-thumb" />
        </template>
      </el-table-column>
      <el-table-column prop="url" label="链接" align="center" />
      <el-table-column prop="type" label="资源类型" align="center" />
      <el-table-column label="状态" align="center">
        <template #default="{ row }">
          <el-tag :type="row.status === false ? 'danger' : 'success'">
            {{ row.status === false ? '禁用' : '启用' }}
          </el-tag>
          <el-switch v-model="row.status" @change="changeStatus(row)" style="margin-left: 5px" />
        </template>
      </el-table-column>
      <el-table-column prop="remark" label="备注" align="center" />
      <el-table-column prop="createTime" label="创建时间" align="center" />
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

    <el-dialog
      v-model="addDialog"
      title="资源聚合"
      width="50%"
      :before-close="clearDialog"
      :close-on-click-modal="false"
    >
      <div>
        <div style="display: flex; justify-content: center; margin-bottom: 5px">
          <el-radio-group v-model="form.type">
            <el-radio-button value="friendUrl">友链</el-radio-button>
            <el-radio-button value="lovePhoto">图片</el-radio-button>
            <el-radio-button value="funny">音乐</el-radio-button>
            <el-radio-button value="favorites">收藏夹</el-radio-button>
          </el-radio-group>
        </div>
        <div style="margin-bottom: 5px">标题：</div>
        <el-input v-model="form.title" maxlength="60" />
        <div style="margin-top: 10px; margin-bottom: 5px">分类：</div>
        <el-input
          :disabled="!['friendUrl', 'lovePhoto', 'funny', 'favorites'].includes(form.type)"
          v-model="form.classify"
          maxlength="30"
        />
        <div style="margin-top: 10px; margin-bottom: 5px">简介：</div>
        <el-input
          :disabled="!['friendUrl', 'favorites'].includes(form.type)"
          v-model="form.introduction"
          maxlength="1000"
        />
        <div style="margin-top: 10px; margin-bottom: 5px">封面：</div>
        <el-input v-model="form.cover" />
        <div style="margin-top: 10px; margin-bottom: 5px">链接：</div>
        <el-input
          :disabled="!['friendUrl', 'funny', 'favorites'].includes(form.type)"
          v-model="form.url"
        />
        <div style="margin-top: 10px; margin-bottom: 5px">备注：</div>
        <el-input v-model="form.remark" type="textarea" maxlength="1000" />
      </div>
      <div style="display: flex; justify-content: center; margin-top: 30px">
        <el-button type="primary" @click="addResourcePath">提交</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
  /**
   * 资源聚合管理页面
   * @description 资源聚合记录的增删改查与状态切换
   * @author ZhangShuang
   * @date 2026-12-29
   */
  import { reactive, ref, onMounted } from 'vue';
  import { listResourcePath, saveResourcePath, updateResourcePath, deleteResourcePath } from '@/api/admin/webInfo';
  import { isEmpty } from '@/utils/common';
  import { ElMessage, ElMessageBox } from 'element-plus';

  const query = reactive({ current: 1, size: 10, total: 0, resourceType: '', status: null as boolean | null });
  const resourcePaths = ref<any[]>([]);
  const addDialog = ref(false);
  const isUpdate = ref(false);
  const form = reactive({
    title: '',
    classify: '',
    introduction: '',
    cover: '',
    url: '',
    type: '',
    remark: ''
  });

  /**
   * 获取资源聚合列表
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function getData() {
    const res = await listResourcePath(query);
    resourcePaths.value = res.data?.records || [];
    query.total = res.data?.total || 0;
  }

  /**
   * 搜索资源聚合
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function search() {
    query.current = 1;
    getData();
  }

  /**
   * 修改资源聚合状态
   * @param {object} item - 资源聚合行数据
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function changeStatus(item: any) {
    await updateResourcePath(item);
    ElMessage.success('修改成功！');
  }

  /**
   * 删除资源聚合
   * @param {object} row - 资源聚合行数据
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function handleDelete(row: any) {
    await ElMessageBox.confirm('确认删除？', '提示');
    await deleteResourcePath({ id: row.id });
    ElMessage.success('删除成功！');
    search();
  }

  /**
   * 打开编辑资源聚合对话框
   * @param {object} row - 资源聚合行数据
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function handleEdit(row: any) {
    Object.assign(form, JSON.parse(JSON.stringify(row)));
    addDialog.value = true;
    isUpdate.value = true;
  }

  /**
   * 保存资源聚合
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function addResourcePath() {
    if (isEmpty(form.title) || isEmpty(form.type)) {
      ElMessage.error('标题和资源类型不能为空！');
      return;
    }
    if (isUpdate.value) {
      await updateResourcePath({ ...form });
    } else {
      await saveResourcePath({ ...form });
    }
    ElMessage.success('保存成功！');
    addDialog.value = false;
    clearDialog();
    search();
  }

  /**
   * 关闭对话框并重置表单
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function clearDialog() {
    isUpdate.value = false;
    addDialog.value = false;
    Object.assign(form, { title: '', classify: '', introduction: '', cover: '', url: '', type: '', remark: '' });
  }

  onMounted(getData);
</script>

<style scoped>
  .handle-box {
    margin-bottom: 20px;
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
