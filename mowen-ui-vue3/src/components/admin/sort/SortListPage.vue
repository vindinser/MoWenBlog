<template>
  <div>
    <div style="margin-bottom: 20px">
      <el-button type="primary" @click="openSortDialog">新增分类</el-button>
    </div>
    <el-table :data="sortInfo" border>
      <el-table-column prop="id" label="ID" width="55" align="center" />
      <el-table-column prop="sortName" label="分类名称" align="center" />
      <el-table-column prop="sortDescription" label="分类描述" align="center" />
      <el-table-column label="分类类型" align="center">
        <template #default="{ row }">
          <span v-if="row.sortType === 0">导航栏分类</span>
          <span v-else>普通分类</span>
        </template>
      </el-table-column>
      <el-table-column prop="priority" label="分类优先级" align="center" />
      <el-table-column prop="countOfSort" label="文章总数" align="center" />
      <el-table-column label="操作" width="380" align="center">
        <template #default="{ row }">
          <el-button @click="editSort(row)">编辑分类</el-button>
          <el-button @click="sayLabel(row)">查看标签</el-button>
          <el-button @click="insertLabel(row)">新增标签</el-button>
          <el-button type="danger" @click="deleteHandle(row.id, 1)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-table v-if="sort.labels?.length" :data="sort.labels" border style="margin-top: 40px">
      <el-table-column prop="id" label="ID" width="55" align="center" />
      <el-table-column label="分类名称" align="center">
        <span>{{ sort.sortName }}</span>
      </el-table-column>
      <el-table-column prop="labelName" label="标签名称" align="center" />
      <el-table-column prop="labelDescription" label="标签描述" align="center" />
      <el-table-column prop="countOfLabel" label="文章总数" align="center" />
      <el-table-column label="操作" width="320" align="center">
        <template #default="{ row }">
          <el-button @click="editLabel(row)">编辑标签</el-button>
          <el-button type="danger" @click="deleteHandle(row.id, 2)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="sortDialog" title="分类" width="30%" :before-close="handleClose">
      <div class="my-dialog">
        <div style="display: flex; justify-content: center; margin-bottom: 12px">
          <el-radio-group v-model="sortForm.sortType">
            <el-radio-button :value="0">导航栏分类</el-radio-button>
            <el-radio-button :value="1">普通分类</el-radio-button>
          </el-radio-group>
        </div>
        <el-input v-model="sortForm.sortName" placeholder="请输入分类名称">
          <template #prepend>分类名称</template>
        </el-input>
        <el-input v-model="sortForm.sortDescription" placeholder="请输入分类描述" style="margin-top: 12px">
          <template #prepend>分类描述</template>
        </el-input>
        <el-input
          v-model.number="sortForm.priority"
          type="number"
          placeholder="请输入整数，数字小的在前面"
          style="margin-top: 12px"
        >
          <template #prepend>分类优先级</template>
        </el-input>
      </div>
      <template #footer>
        <el-button @click="handleClose">取消</el-button>
        <el-button type="primary" @click="saveSortEdit">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="labelDialog" title="标签" width="30%" :before-close="handleClose">
      <div class="my-dialog">
        <el-input v-model="labelForm.labelName" placeholder="请输入标签名称">
          <template #prepend>标签名称</template>
        </el-input>
        <el-input v-model="labelForm.labelDescription" placeholder="请输入标签描述" style="margin-top: 12px">
          <template #prepend>标签描述</template>
        </el-input>
      </div>
      <template #footer>
        <el-button @click="handleClose">取消</el-button>
        <el-button type="primary" @click="saveLabelEdit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
  /**
   * 分类管理页面
   * @description 分类与标签的增删改查，双层表格展示
   * @author ZhangShuang
   * @date 2026-12-29
   */
  import { ref, reactive, onMounted } from 'vue';
  import { getSortInfo, saveSort, updateSort, deleteSort, saveLabel, updateLabel, deleteLabel } from '@/api/admin/sort';
  import { isEmpty } from '@/utils/common';
  import { ElMessage, ElMessageBox } from 'element-plus';

  const sortDialog = ref(false);
  const labelDialog = ref(false);
  const sortInfo = ref<any[]>([]);
  const sort = ref<any>({});
  const sortForm = reactive({
    id: null as number | null,
    sortName: '',
    sortDescription: '',
    sortType: null as number | null,
    priority: null as number | null
  });
  const labelForm = reactive({
    id: null as number | null,
    sortId: null as number | null,
    labelName: '',
    labelDescription: ''
  });

  /**
   * 获取分类与标签信息
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function getData() {
    const res = await getSortInfo();
    sortInfo.value = res.data || [];
  }

  /**
   * 删除分类或标签
   * @param {number} id - 分类或标签 ID
   * @param {number} flag - 1 表示分类，2 表示标签
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function deleteHandle(id: number, flag: number) {
    await ElMessageBox.confirm('确认删除？', '提示');
    if (flag === 1) {
      await deleteSort({ id });
    } else {
      await deleteLabel({ id });
    }
    ElMessage.success('删除成功！');
    sort.value = {};
    getData();
  }

  /**
   * 保存分类（新增或更新）
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function saveSortEdit() {
    if (isEmpty(sortForm.sortType) || isEmpty(sortForm.priority) || isEmpty(sortForm.sortName) || isEmpty(sortForm.sortDescription)) {
      ElMessage.error('请完善所有分类信息！');
      return;
    }
    if (isEmpty(sortForm.id)) {
      await saveSort({ ...sortForm });
    } else {
      await updateSort({ ...sortForm });
    }
    ElMessage.success('保存成功！');
    getData();
    handleClose();
  }

  /**
   * 保存标签（新增或更新）
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function saveLabelEdit() {
    if (isEmpty(labelForm.labelName) || isEmpty(labelForm.labelDescription)) {
      ElMessage.error('请完善所有标签信息！');
      return;
    }
    if (isEmpty(labelForm.id)) {
      await saveLabel({ ...labelForm });
    } else {
      await updateLabel({ ...labelForm });
    }
    ElMessage.success('保存成功！');
    getData();
    handleClose();
    sort.value = {};
  }

  /**
   * 打开编辑分类对话框
   * @param {object} row - 分类行数据
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function editSort(row: any) {
    Object.assign(sortForm, {
      id: row.id,
      sortName: row.sortName,
      sortDescription: row.sortDescription,
      sortType: row.sortType,
      priority: row.priority
    });
    sortDialog.value = true;
  }

  /**
   * 打开编辑标签对话框
   * @param {object} row - 标签行数据
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function editLabel(row: any) {
    Object.assign(labelForm, {
      id: row.id,
      sortId: row.sortId,
      labelName: row.labelName,
      labelDescription: row.labelDescription
    });
    labelDialog.value = true;
  }

  /**
   * 打开新增标签对话框
   * @param {object} row - 分类行数据
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function insertLabel(row: any) {
    Object.assign(labelForm, { id: null, sortId: row.id, labelName: '', labelDescription: '' });
    labelDialog.value = true;
  }

  /**
   * 查看分类下的标签
   * @param {object} row - 分类行数据
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function sayLabel(row: any) {
    sort.value = row;
  }

  /**
   * 打开新增分类对话框
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function openSortDialog() {
    Object.assign(sortForm, { id: null, sortName: '', sortDescription: '', sortType: null, priority: null });
    sortDialog.value = true;
  }

  /**
   * 关闭对话框并重置表单
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function handleClose() {
    Object.assign(sortForm, { id: null, sortName: '', sortDescription: '', sortType: null, priority: null });
    Object.assign(labelForm, { id: null, sortId: null, labelName: '', labelDescription: '' });
    sortDialog.value = false;
    labelDialog.value = false;
  }

  onMounted(getData);
</script>

<style scoped>
  .my-dialog > div {
    margin: 12px;
  }
</style>
