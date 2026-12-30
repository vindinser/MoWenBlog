<template>
  <div>
    <el-tag effect="dark" class="my-tag">基础信息</el-tag>
    <el-form :model="webInfo" :rules="rules" ref="ruleForm" label-width="80px" class="demo-ruleForm">
      <el-form-item label="网站名称" prop="webName">
        <el-input v-model="webInfo.webName" />
      </el-form-item>
      <el-form-item label="网站标题" prop="webTitle">
        <el-input v-model="webInfo.webTitle" />
      </el-form-item>
      <el-form-item label="页脚" prop="footer">
        <el-input v-model="webInfo.footer" />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-switch v-model="webInfo.status" @change="changeWebStatus" />
      </el-form-item>
      <el-form-item label="背景" prop="backgroundImage">
        <div style="display: flex">
          <el-input v-model="webInfo.backgroundImage" />
          <el-image
            lazy
            style="margin-left: 10px"
            :preview-src-list="[webInfo.backgroundImage]"
            :src="webInfo.backgroundImage"
            fit="cover"
            class="table-td-thumb"
          />
        </div>
      </el-form-item>
      <el-form-item label="头像" prop="avatar">
        <div style="display: flex">
          <el-input v-model="webInfo.avatar" />
          <el-image
            lazy
            style="margin-left: 10px"
            :preview-src-list="[webInfo.avatar]"
            :src="webInfo.avatar"
            fit="cover"
            class="table-td-thumb"
          />
        </div>
      </el-form-item>
      <el-form-item label="提示" prop="waifuJson">
        <div style="display: flex">
          <el-input :disabled="disabled" :rows="6" type="textarea" v-model="webInfo.waifuJson" />
          <el-icon
            style="cursor: pointer; margin-left: 10px; font-size: 18px; font-weight: bold; color: var(--el-color-primary)"
            @click="disabled = !disabled"
          >
            <Edit />
          </el-icon>
        </div>
      </el-form-item>
    </el-form>
    <div style="display: flex; justify-content: center; margin-bottom: 22px">
      <el-button type="primary" @click="submitForm">保存基本信息</el-button>
    </div>

    <el-tag effect="dark" class="my-tag">公告</el-tag>
    <el-tag v-for="(notice, i) in notices" :key="i" closable @close="handleClose(notices, notice)">
      {{ notice }}
    </el-tag>
    <el-input
      v-if="inputNoticeVisible"
      v-model="inputNoticeValue"
      size="small"
      @keyup.enter="handleInputNoticeConfirm"
      @blur="handleInputNoticeConfirm"
    />
    <el-button v-else size="small" @click="showNoticeInput">+ 公告</el-button>
    <div style="display: flex; justify-content: center; margin-bottom: 22px">
      <el-button type="primary" @click="saveNotice">保存公告</el-button>
    </div>

    <el-tag effect="dark" class="my-tag">随机名称</el-tag>
    <el-tag
      v-for="(name, i) in randomName"
      :key="i"
      effect="dark"
      closable
      @close="handleClose(randomName, name)"
    >
      {{ name }}
    </el-tag>
    <el-input
      v-if="inputRandomNameVisible"
      v-model="inputRandomNameValue"
      size="small"
      @keyup.enter="handleInputRandomNameConfirm"
      @blur="handleInputRandomNameConfirm"
    />
    <el-button v-else size="small" @click="showRandomNameInput">+ 随机名称</el-button>
    <div style="display: flex; justify-content: center; margin-bottom: 22px">
      <el-button type="primary" @click="saveRandomName">保存随机名称</el-button>
    </div>

    <el-tag effect="dark" class="my-tag">随机头像</el-tag>
    <div v-for="(avatar, i) in randomAvatar" :key="i" style="display: flex">
      <el-tag closable @close="handleClose(randomAvatar, avatar)">{{ avatar }}</el-tag>
      <el-image
        lazy
        class="table-td-thumb"
        style="margin: 10px"
        :preview-src-list="[avatar]"
        :src="avatar"
        fit="cover"
      />
    </div>
    <el-input
      v-if="inputRandomAvatarVisible"
      v-model="inputRandomAvatarValue"
      size="small"
      @keyup.enter="handleInputRandomAvatarConfirm"
      @blur="handleInputRandomAvatarConfirm"
    />
    <el-button v-else size="small" @click="showRandomAvatarInput">+ 随机头像</el-button>
    <div style="display: flex; justify-content: center; margin-bottom: 22px">
      <el-button type="primary" @click="saveRandomAvatar">保存随机头像</el-button>
    </div>

    <el-tag effect="dark" class="my-tag">随机封面</el-tag>
    <div v-for="(cover, i) in randomCover" :key="i" style="display: flex">
      <el-tag closable @close="handleClose(randomCover, cover)">{{ cover }}</el-tag>
      <el-image
        lazy
        class="table-td-thumb"
        style="margin: 10px"
        :preview-src-list="[cover]"
        :src="cover"
        fit="cover"
      />
    </div>
    <el-input
      v-if="inputRandomCoverVisible"
      v-model="inputRandomCoverValue"
      size="small"
      @keyup.enter="handleInputRandomCoverConfirm"
      @blur="handleInputRandomCoverConfirm"
    />
    <el-button v-else size="small" @click="showRandomCoverInput">+ 随机封面</el-button>
    <div style="display: flex; justify-content: center; margin-bottom: 40px">
      <el-button type="primary" @click="saveRandomCover">保存随机封面</el-button>
    </div>

    <div>
      <el-button type="danger" @click="resetForm">重置所有修改</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
  /**
   * 站点设置页面
   * @description 站点基础信息、公告、随机名称/头像/封面的配置与保存
   * @author ZhangShuang
   * @date 2026-12-29
   */
  import { ref, reactive, nextTick, onMounted } from 'vue';
  import { Edit } from '@element-plus/icons-vue';
  import { getAdminWebInfo, updateWebInfo } from '@/api/admin/webInfo';
  import { ElMessage } from 'element-plus';
  import type { FormInstance } from 'element-plus';

  const ruleForm = ref<FormInstance>();
  const disabled = ref(true);
  const webInfo = reactive({
    id: null as number | null,
    webName: '',
    webTitle: '',
    footer: '',
    backgroundImage: '',
    avatar: '',
    waifuJson: '',
    status: false
  });
  const notices = ref<string[]>([]);
  const randomAvatar = ref<string[]>([]);
  const randomName = ref<string[]>([]);
  const randomCover = ref<string[]>([]);

  const inputNoticeVisible = ref(false);
  const inputNoticeValue = ref('');
  const inputRandomNameVisible = ref(false);
  const inputRandomNameValue = ref('');
  const inputRandomAvatarVisible = ref(false);
  const inputRandomAvatarValue = ref('');
  const inputRandomCoverVisible = ref(false);
  const inputRandomCoverValue = ref('');

  const rules = {
    webName: [
      { required: true, message: '请输入网站名称', trigger: 'blur' },
      { min: 1, max: 10, message: '长度在 1 到 10 个字符', trigger: 'change' }
    ],
    webTitle: [{ required: true, message: '请输入网站标题', trigger: 'blur' }],
    footer: [{ required: true, message: '请输入页脚', trigger: 'blur' }],
    backgroundImage: [{ required: true, message: '请输入背景', trigger: 'change' }],
    avatar: [{ required: true, message: '请上传头像', trigger: 'change' }]
  };

  /**
   * 获取站点信息
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function getData() {
    const res = await getAdminWebInfo();
    if (res.data) {
      Object.assign(webInfo, {
        id: res.data.id,
        webName: res.data.webName,
        webTitle: res.data.webTitle,
        footer: res.data.footer,
        backgroundImage: res.data.backgroundImage,
        avatar: res.data.avatar,
        waifuJson: res.data.waifuJson,
        status: res.data.status
      });
      notices.value = JSON.parse(res.data.notices || '[]');
      randomAvatar.value = JSON.parse(res.data.randomAvatar || '[]');
      randomName.value = JSON.parse(res.data.randomName || '[]');
      randomCover.value = JSON.parse(res.data.randomCover || '[]');
    }
  }

  /**
   * 切换站点状态
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function changeWebStatus() {
    await updateWebInfo({ id: webInfo.id, status: webInfo.status });
    ElMessage.success('保存成功！');
  }

  /**
   * 提交保存站点基础信息
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function submitForm() {
    ruleForm.value?.validate(async (valid) => {
      if (valid) {
        await updateWebInfo({ ...webInfo });
        ElMessage.success('保存成功！');
        getData();
      } else {
        ElMessage.error('请完善必填项！');
      }
    });
  }

  /**
   * 重置表单
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function resetForm() {
    ruleForm.value?.resetFields();
    getData();
  }

  /**
   * 关闭标签时从数组中移除
   * @param {string[]} array - 目标数组
   * @param {string} item - 要移除的项
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function handleClose(array: string[], item: string) {
    array.splice(array.indexOf(item), 1);
  }

  /**
   * 确认新增公告
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function handleInputNoticeConfirm() {
    if (inputNoticeValue.value) {
      notices.value.push(inputNoticeValue.value);
    }
    inputNoticeVisible.value = false;
    inputNoticeValue.value = '';
  }

  /**
   * 显示公告输入框
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function showNoticeInput() {
    inputNoticeVisible.value = true;
    nextTick(() => {
      const input = document.querySelector('.input-new-tag input') as HTMLInputElement;
      input?.focus();
    });
  }

  /**
   * 保存公告
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function saveNotice() {
    await updateWebInfo({ id: webInfo.id, notices: JSON.stringify(notices.value) });
    ElMessage.success('保存成功！');
  }

  /**
   * 确认新增随机名称
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function handleInputRandomNameConfirm() {
    if (inputRandomNameValue.value) {
      randomName.value.push(inputRandomNameValue.value);
    }
    inputRandomNameVisible.value = false;
    inputRandomNameValue.value = '';
  }

  /**
   * 显示随机名称输入框
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function showRandomNameInput() {
    inputRandomNameVisible.value = true;
    nextTick(() => {
      const inputs = document.querySelectorAll('.input-new-tag input');
      (inputs[1] as HTMLInputElement)?.focus();
    });
  }

  /**
   * 保存随机名称
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function saveRandomName() {
    await updateWebInfo({ id: webInfo.id, randomName: JSON.stringify(randomName.value) });
    ElMessage.success('保存成功！');
  }

  /**
   * 确认新增随机头像
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function handleInputRandomAvatarConfirm() {
    if (inputRandomAvatarValue.value) {
      randomAvatar.value.push(inputRandomAvatarValue.value);
    }
    inputRandomAvatarVisible.value = false;
    inputRandomAvatarValue.value = '';
  }

  /**
   * 显示随机头像输入框
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function showRandomAvatarInput() {
    inputRandomAvatarVisible.value = true;
    nextTick(() => {
      const inputs = document.querySelectorAll('.input-new-tag input');
      (inputs[2] as HTMLInputElement)?.focus();
    });
  }

  /**
   * 保存随机头像
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function saveRandomAvatar() {
    await updateWebInfo({ id: webInfo.id, randomAvatar: JSON.stringify(randomAvatar.value) });
    ElMessage.success('保存成功！');
  }

  /**
   * 确认新增随机封面
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function handleInputRandomCoverConfirm() {
    if (inputRandomCoverValue.value) {
      randomCover.value.push(inputRandomCoverValue.value);
    }
    inputRandomCoverVisible.value = false;
    inputRandomCoverValue.value = '';
  }

  /**
   * 显示随机封面输入框
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function showRandomCoverInput() {
    inputRandomCoverVisible.value = true;
    nextTick(() => {
      const inputs = document.querySelectorAll('.input-new-tag input');
      (inputs[3] as HTMLInputElement)?.focus();
    });
  }

  /**
   * 保存随机封面
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function saveRandomCover() {
    await updateWebInfo({ id: webInfo.id, randomCover: JSON.stringify(randomCover.value) });
    ElMessage.success('保存成功！');
  }

  onMounted(getData);
</script>

<style scoped>
  .my-tag {
    width: 100% !important;
    text-align: left;
    background: linear-gradient(135deg, #eef2ff, #f5f3ff);
    color: var(--app-primary-dark);
    border: none;
    height: 42px;
    line-height: 42px;
    font-size: 15px;
    font-weight: 600;
    border-radius: 10px;
    padding-left: 14px;
    margin: 10px 0 20px !important;
  }

  :deep(.el-tag) {
    max-width: calc(100% - 20px);
    white-space: unset;
    height: unset;
    margin: 10px;
  }

  .button-new-tag {
    margin: 10px;
    height: 32px;
    line-height: 32px;
    padding-top: 0;
    padding-bottom: 0;
  }

  .input-new-tag {
    max-width: calc(100% - 20px);
    margin: 10px;
  }

  .table-td-thumb {
    border-radius: 8px;
    width: 40px;
    height: 40px;
  }
</style>
