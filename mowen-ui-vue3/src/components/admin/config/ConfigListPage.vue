<template>
  <div>
    <div style="margin-bottom: 20px">
      <el-button type="primary" @click="dialogVisible = true">新增配置</el-button>
    </div>
    <el-table :data="configList" height="75vh" border>
      <el-table-column prop="id" label="ID" width="55" align="center" />
      <el-table-column prop="configName" label="名称" align="center" />
      <el-table-column prop="configKey" label="键名" align="center" />
      <el-table-column prop="configValue" label="键值" align="center" />
      <el-table-column label="类型" align="center">
        <template #default="{ row }">
          <span v-if="row.configType === '1'">私有</span>
          <span v-else>公开</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="200" align="center">
        <template #default="{ row }">
          <el-button @click="editConfig(row)">编辑</el-button>
          <el-button type="danger" @click="handleDelete(row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="dialogVisible" title="配置" width="30%" :before-close="handleClose">
      <el-form :model="configForm" label-width="80px">
        <el-form-item label="名称"><el-input v-model="configForm.configName" /></el-form-item>
        <el-form-item label="键名"><el-input v-model="configForm.configKey" /></el-form-item>
        <el-form-item label="键值"><el-input v-model="configForm.configValue" /></el-form-item>
        <el-form-item label="类型">
          <el-radio-group v-model="configForm.configType">
            <el-radio-button value="1">私有</el-radio-button>
            <el-radio-button value="2">公开</el-radio-button>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="handleClose">取消</el-button>
        <el-button type="primary" @click="saveConfig">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
  /**
   * 配置管理页面
   * @description 系统配置的增删改查
   * @author ZhangShuang
   * @date 2026-12-29
   */
  import { ref, onMounted } from 'vue';
  import { listConfig, saveOrUpdateConfig, deleteConfig } from '@/api/admin/config';
  import { ElMessage, ElMessageBox } from 'element-plus';

  const configList = ref<any[]>([]);
  const dialogVisible = ref(false);
  const configForm = ref({
    id: null as number | null,
    configName: '',
    configKey: '',
    configValue: '',
    configType: ''
  });

  /**
   * 获取配置列表
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function getData() {
    const res = await listConfig();
    configList.value = res.data || [];
  }

  /**
   * 打开编辑配置对话框
   * @param {object} row - 配置行数据
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function editConfig(row: any) {
    configForm.value = { ...row };
    dialogVisible.value = true;
  }

  /**
   * 保存配置
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function saveConfig() {
    if (!configForm.value.configName || !configForm.value.configKey || !configForm.value.configType) {
      ElMessage.error('请完善所有配置信息！');
      return;
    }
    await ElMessageBox.confirm('编辑后需要重启MOWEN服务，确认编辑？', '提示');
    await saveOrUpdateConfig(configForm.value);
    ElMessage.success('保存成功！');
    handleClose();
    getData();
  }

  /**
   * 删除配置
   * @param {object} row - 配置行数据
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function handleDelete(row: any) {
    await ElMessageBox.confirm('确认删除？', '提示');
    await deleteConfig({ id: row.id });
    ElMessage.success('删除成功！');
    getData();
  }

  /**
   * 关闭对话框并重置表单
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function handleClose() {
    configForm.value = { id: null, configName: '', configKey: '', configValue: '', configType: '' };
    dialogVisible.value = false;
  }

  onMounted(getData);
</script>

<style scoped>
  .my-dialog > div {
    margin: 12px;
  }
</style>
