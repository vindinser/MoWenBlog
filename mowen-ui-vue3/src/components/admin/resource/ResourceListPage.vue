<template>
  <div>
    <div class="handle-box">
      <el-select v-model="query.resourceType" placeholder="资源类型" style="width: 200px" class="mrb10">
        <el-option label="文章封面" value="articleCover" />
        <el-option label="文章图片" value="articlePicture" />
        <el-option label="用户头像" value="userAvatar" />
        <el-option label="网站头像" value="webAvatar" />
        <el-option label="背景图片" value="webBackgroundImage" />
        <el-option label="随机头像" value="randomAvatar" />
        <el-option label="随机封面" value="randomCover" />
        <el-option label="表情包" value="internetMeme" />
        <el-option label="画笔图片" value="graffiti" />
        <el-option label="评论图片" value="commentPicture" />
        <el-option label="音乐声音" value="funnyUrl" />
        <el-option label="音乐封面" value="funnyCover" />
        <el-option label="收藏夹封面" value="favoritesCover" />
        <el-option label="旅拍图片" value="lovePhotoCover" />
      </el-select>
      <el-button type="primary" @click="search">搜索</el-button>
      <el-button type="primary" @click="addResources">新增资源</el-button>
    </div>
    <el-table :data="resources" border>
      <el-table-column type="index" width="50" />
      <el-table-column prop="id" label="ID" width="55" align="center" />
      <el-table-column prop="originalName" label="名称" align="center" />
      <el-table-column prop="userId" label="用户ID" align="center" />
      <el-table-column prop="type" label="资源类型" align="center" />
      <el-table-column label="状态" align="center">
        <template #default="{ row }">
          <el-tag :type="row.status === false ? 'danger' : 'success'">
            {{ row.status === false ? '禁用' : '启用' }}
          </el-tag>
          <el-switch v-model="row.status" @change="changeStatus(row)" style="margin-left: 5px" />
        </template>
      </el-table-column>
      <el-table-column label="路径" align="center">
        <template #default="{ row }">
          <el-image
            v-if="row.mimeType?.includes('image')"
            lazy
            :src="row.path"
            fit="cover"
            class="table-td-thumb"
          />
          <span v-else>{{ row.path }}</span>
        </template>
      </el-table-column>
      <el-table-column label="大小(KB)" align="center">
        <template #default="{ row }">
          {{ Math.round(row.size / 1024) }}
        </template>
      </el-table-column>
      <el-table-column prop="mimeType" label="类型" align="center" />
      <el-table-column prop="storeType" label="存储平台" align="center" />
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

    <el-dialog v-model="resourceDialog" title="文件" width="25%" :close-on-click-modal="false">
      <el-upload
        drag
        multiple
        :auto-upload="false"
        :on-change="handleChange"
        :http-request="customUpload"
        accept="image/*, video/*, audio/*"
        :limit="10"
      >
        <el-icon class="el-icon--upload"><UploadFilled /></el-icon>
        <div class="el-upload__text">拖拽上传 / 点击上传</div>
        <template #tip>
          <div class="el-upload__tip">一次最多上传10个文件，且每个文件不超过100M！</div>
        </template>
      </el-upload>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
  /**
   * 资源管理页面
   * @description 资源列表查询、上传、状态切换与删除
   * @author ZhangShuang
   * @date 2026-12-29
   */
  import { reactive, ref, onMounted } from 'vue';
  import { UploadFilled } from '@element-plus/icons-vue';
  import { listResource, deleteResource, changeResourceStatus, uploadResource } from '@/api/admin/resource';
  import { ElMessage, ElMessageBox } from 'element-plus';

  const query = reactive({ current: 1, size: 10, total: 0, resourceType: '' });
  const resources = ref<any[]>([]);
  const resourceDialog = ref(false);

  /**
   * 获取资源列表
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function getData() {
    const res = await listResource(query);
    resources.value = res.data?.records || [];
    query.total = res.data?.total || 0;
  }

  /**
   * 搜索资源
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function search() {
    query.current = 1;
    getData();
  }

  /**
   * 打开新增资源对话框
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function addResources() {
    if (!query.resourceType) {
      ElMessage.error('请选择资源类型！');
      return;
    }
    resourceDialog.value = true;
  }

  /**
   * 修改资源状态
   * @param {object} item - 资源行数据
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function changeStatus(item: any) {
    await changeResourceStatus({ id: item.id, flag: item.status });
    ElMessage.success('修改成功！');
  }

  /**
   * 删除资源
   * @param {object} row - 资源行数据
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function handleDelete(row: any) {
    await ElMessageBox.confirm('确认删除资源？', '提示');
    await deleteResource({ path: row.path });
    ElMessage.success('删除成功！');
    query.current = 1;
    getData();
  }

  /**
   * 文件选择变化回调
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function handleChange() {}

  /**
   * 自定义上传
   * @param {object} options - 上传选项
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function customUpload(options: any) {
    const formData = new FormData();
    const key = `${query.resourceType}/${Date.now()}${options.file.name}`;
    formData.append('file', options.file);
    formData.append('originalName', options.file.name);
    formData.append('key', key);
    formData.append('relativePath', key);
    formData.append('type', query.resourceType);
    formData.append('storeType', localStorage.getItem('defaultStoreType') || 'qiniu');
    await uploadResource(formData);
    ElMessage.success('上传成功！');
    resourceDialog.value = false;
    getData();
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
