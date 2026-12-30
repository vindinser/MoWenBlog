<template>
  <div>
    <div class="handle-box">
      <el-select v-model="query.userType" placeholder="用户类型" style="width: 120px" class="mrb10">
        <el-option label="站长" :value="0" />
        <el-option label="管理员" :value="1" />
        <el-option label="普通用户" :value="2" />
      </el-select>
      <el-select v-model="query.userStatus" placeholder="用户状态" style="width: 120px" class="mrb10">
        <el-option label="启用" :value="true" />
        <el-option label="禁用" :value="false" />
      </el-select>
      <el-select v-model="query.userLv" placeholder="用户等级" style="width: 120px" class="mrb10">
        <el-option v-for="i in 6" :key="i" :label="`VIP${i}`" :value="i" />
      </el-select>
      <el-input
        v-model="query.searchKey"
        placeholder="用户名/手机号/邮箱"
        class="handle-input mrb10"
      />
      <el-button type="primary" @click="search">搜索</el-button>
      <el-button @click="clearSearch">清除参数</el-button>
    </div>
    <el-table :data="users" border>
      <el-table-column prop="id" label="ID" width="55" align="center" />
      <el-table-column prop="username" label="用户名" align="center" />
      <el-table-column prop="phoneNumber" label="手机号" align="center" />
      <el-table-column prop="email" label="邮箱" align="center" />
      <el-table-column label="赞赏" width="100" align="center">
        <template #default="{ row }">
          <el-input v-model="row.admire" size="small" maxlength="30" @blur="changeAdmire(row)" />
        </template>
      </el-table-column>
      <el-table-column label="用户等级" width="100" align="center">
        <template #default="{ row }">
          <el-tag type="success" style="cursor: pointer" @click="editVip(row)">VIP{{ row.userLv }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="用户状态" align="center">
        <template #default="{ row }">
          <el-tag :type="row.userStatus === false ? 'danger' : 'success'">
            {{ row.userStatus === false ? '禁用' : '启用' }}
          </el-tag>
          <el-switch
            v-if="row.id !== adminStore.adminId"
            v-model="row.userStatus"
            @change="changeStatus(row)"
            style="margin-left: 5px"
          />
        </template>
      </el-table-column>
      <el-table-column label="头像" align="center">
        <template #default="{ row }">
          <el-image lazy :src="row.avatar" fit="cover" class="table-td-thumb" />
        </template>
      </el-table-column>
      <el-table-column label="性别" align="center">
        <template #default="{ row }">
          <el-tag v-if="row.gender === 1">男</el-tag>
          <el-tag v-else-if="row.gender === 2">女</el-tag>
          <el-tag v-else>保密</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="introduction" label="简介" align="center" />
      <el-table-column label="用户类型" width="100" align="center">
        <template #default="{ row }">
          <el-tag v-if="row.userType === 0">站长</el-tag>
          <el-tag v-else-if="row.userType === 1" style="cursor: pointer" @click="editType(row)">
            管理员
          </el-tag>
          <el-tag v-else style="cursor: pointer" @click="editType(row)">普通用户</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="createTime" label="注册时间" align="center" />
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

    <el-dialog v-model="typeDialogVisible" title="修改用户类型" width="30%">
      <el-radio-group v-model="changeForm.userType">
        <el-radio-button :value="1">管理员</el-radio-button>
        <el-radio-button :value="2">普通用户</el-radio-button>
      </el-radio-group>
      <template #footer>
        <el-button @click="typeDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveType">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="vipDialogVisible" title="修改用户等级" width="40%">
      <el-radio-group v-model="changeForm.userLv">
        <el-radio-button v-for="i in 6" :key="i" :value="i">VIP{{ i }}</el-radio-button>
      </el-radio-group>
      <template #footer>
        <el-button @click="vipDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveVip">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
  /**
   * 用户管理页面
   * @description 用户列表查询、状态切换、类型/等级修改与赞赏编辑
   * @author ZhangShuang
   * @date 2026-12-29
   */
  import { reactive, ref, onMounted } from 'vue';
  import { useAdminStore } from '@/stores/admin';
  import { listUsers, changeUserStatus, changeUserAdmire, changeUserType, changeUserLv } from '@/api/admin/user';
  import { ElMessage, ElMessageBox } from 'element-plus';

  const adminStore = useAdminStore();

  const query = reactive({
    current: 1,
    size: 10,
    total: 0,
    searchKey: '',
    userType: null as number | null,
    userStatus: null as boolean | null,
    userLv: null as number | null
  });
  const users = ref<any[]>([]);
  const typeDialogVisible = ref(false);
  const vipDialogVisible = ref(false);
  const changeForm = ref({ id: null as any, userType: null as any, userLv: null as any });

  /**
   * 获取用户列表
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function getData() {
    const res = await listUsers(query);
    users.value = res.data?.records || [];
    query.total = res.data?.total || 0;
  }

  /**
   * 搜索用户
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function search() {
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
      userType: null,
      userStatus: null,
      userLv: null
    });
    getData();
  }

  /**
   * 修改用户状态
   * @param {object} user - 用户行数据
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function changeStatus(user: any) {
    await changeUserStatus({ userId: user.id, flag: user.userStatus });
    ElMessage.success('修改成功！');
  }

  /**
   * 修改用户赞赏信息
   * @param {object} user - 用户行数据
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function changeAdmire(user: any) {
    if (!user.admire) return;
    await ElMessageBox.confirm('确认保存？', '提示');
    await changeUserAdmire({ userId: user.id, admire: user.admire });
    ElMessage.success('修改成功！');
  }

  /**
   * 打开修改用户类型对话框
   * @param {object} user - 用户行数据
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function editType(user: any) {
    changeForm.value = { id: user.id, userType: user.userType, userLv: user.userLv };
    typeDialogVisible.value = true;
  }

  /**
   * 打开修改用户等级对话框
   * @param {object} user - 用户行数据
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function editVip(user: any) {
    if (user.userType === 0) {
      ElMessage.warning('站长不能修改等级！');
      return;
    }
    changeForm.value = { id: user.id, userType: user.userType, userLv: user.userLv };
    vipDialogVisible.value = true;
  }

  /**
   * 保存用户类型修改
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function saveType() {
    await changeUserType({ userId: changeForm.value.id, userType: changeForm.value.userType });
    ElMessage.success('修改成功！');
    typeDialogVisible.value = false;
    getData();
  }

  /**
   * 保存用户等级修改
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function saveVip() {
    await changeUserLv({ userId: changeForm.value.id, userLv: changeForm.value.userLv });
    ElMessage.success('修改成功！');
    vipDialogVisible.value = false;
    getData();
  }

  onMounted(getData);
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
