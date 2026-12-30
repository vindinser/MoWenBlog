<template>
  <div>
    <el-tag effect="dark" class="my-tag">文章信息</el-tag>
    <el-form :model="article" :rules="rules" ref="ruleForm" label-width="80px" class="demo-ruleForm">
      <el-form-item label="标题" prop="articleTitle">
        <el-input v-model="article.articleTitle" maxlength="30" />
      </el-form-item>
      <el-form-item label="视频链接" prop="videoUrl">
        <el-input v-model="article.videoUrl" maxlength="1000" />
      </el-form-item>
      <el-form-item label-width="auto" prop="articleContent">
        <MdEditor v-model="article.articleContent" />
      </el-form-item>
      <el-form-item label="启用评论" prop="commentStatus">
        <el-tag :type="article.commentStatus === false ? 'danger' : 'success'">
          {{ article.commentStatus === false ? '否' : '是' }}
        </el-tag>
        <el-switch v-model="article.commentStatus" style="margin-left: 10px" />
      </el-form-item>
      <el-form-item label="是否推荐" prop="recommendStatus">
        <el-tag :type="article.recommendStatus === false ? 'danger' : 'success'">
          {{ article.recommendStatus === false ? '否' : '是' }}
        </el-tag>
        <el-switch v-model="article.recommendStatus" style="margin-left: 10px" />
      </el-form-item>
      <el-form-item label="访问类型" prop="viewType">
        <el-select v-model="article.viewType" placeholder="访问类型" style="width: 120px">
          <el-option label="公开" value="public" />
          <el-option label="登录" value="login" />
          <el-option label="用户等级" value="userLv" />
          <el-option label="密码" value="password" />
        </el-select>
      </el-form-item>
      <el-form-item
        v-if="article.viewType && article.viewType !== 'public' && article.viewType !== 'login'"
        label="访问条件"
        prop="viewValue"
      >
        <el-select
          v-if="article.viewType === 'userLv'"
          v-model="article.viewValue"
          placeholder="用户等级"
          style="width: 120px"
        >
          <el-option v-for="i in 6" :key="i" :label="`VIP${i}`" :value="i" />
        </el-select>
        <el-input
          v-else-if="article.viewType === 'password'"
          v-model="article.viewValue"
          maxlength="30"
        />
      </el-form-item>
      <el-form-item
        v-if="article.viewType && article.viewType !== 'public' && article.viewType !== 'login'"
        label="提示"
        prop="tips"
      >
        <el-input v-model="article.tips" maxlength="100" />
      </el-form-item>
      <el-form-item label="封面" prop="articleCover">
        <div style="display: flex">
          <el-input v-model="article.articleCover" />
          <el-image
            lazy
            style="margin-left: 10px"
            :preview-src-list="[article.articleCover]"
            :src="article.articleCover"
            fit="cover"
            class="table-td-thumb"
          />
        </div>
      </el-form-item>
      <el-form-item label="分类" prop="sortId">
        <el-select v-model="article.sortId" placeholder="请选择分类">
          <el-option v-for="item in sorts" :key="item.id" :label="item.sortName" :value="item.id" />
        </el-select>
      </el-form-item>
      <el-form-item label="标签" prop="labelId">
        <el-select v-model="article.labelId" placeholder="请选择标签">
          <el-option
            v-for="item in labelsTemp"
            :key="item.id"
            :label="item.labelName"
            :value="item.id"
          />
        </el-select>
      </el-form-item>
    </el-form>
    <div style="display: flex; justify-content: center; margin-bottom: 22px">
      <el-button type="primary" @click="submitForm">保存</el-button>
      <el-button type="danger" @click="resetForm">重置所有修改</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
  /**
   * 文章编辑页面
   * @description 文章标题、内容、访问权限、封面、分类标签的编辑与保存
   * @author ZhangShuang
   * @date 2026-12-29
   */
  import { ref, reactive, watch, onMounted } from 'vue';
  import { useRoute, useRouter } from 'vue-router';
  import { MdEditor } from 'md-editor-v3';
  import 'md-editor-v3/lib/style.css';
  import { getArticleById, saveArticle, updateArticle, getSortAndLabel } from '@/api/admin/article';
  import { isEmpty } from '@/utils/common';
  import { ElMessage, ElMessageBox } from 'element-plus';
  import type { FormInstance } from 'element-plus';

  const route = useRoute();
  const router = useRouter();

  const id = route.query.id as string;
  const ruleForm = ref<FormInstance>();
  const article = reactive({
    articleTitle: '',
    articleContent: '',
    commentStatus: true,
    recommendStatus: false,
    viewType: '',
    viewValue: '',
    tips: '',
    articleCover: '',
    videoUrl: '',
    sortId: null as number | null,
    labelId: null as number | null
  });
  const sorts = ref<any[]>([]);
  const labels = ref<any[]>([]);
  const labelsTemp = ref<any[]>([]);

  const rules = {
    articleTitle: [{ required: true, message: '请输入标题', trigger: 'change' }],
    articleContent: [{ required: true, message: '请输入内容', trigger: 'change' }],
    articleCover: [{ required: true, message: '请上传封面', trigger: 'change' }],
    sortId: [{ required: true, message: '请选择分类', trigger: 'change' }]
  };

  watch(() => article.sortId, (newVal, oldVal) => {
    if (oldVal !== null) {
      article.labelId = null;
    }
    if (newVal && labels.value.length) {
      labelsTemp.value = labels.value.filter(l => l.sortId === newVal);
    }
  });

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
      if (id) {
        getArticleData();
      }
    }
  }

  /**
   * 获取文章详情
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function getArticleData() {
    const res = await getArticleById({ id: Number(id) });
    if (res.data) {
      Object.assign(article, res.data);
    }
  }

  /**
   * 提交保存文章
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function submitForm() {
    if ((article.viewType === 'password' || article.viewType === 'userLv') && isEmpty(article.viewValue)) {
      ElMessage.error('请设置文章访问参数！');
      return;
    }
    ruleForm.value?.validate(async (valid) => {
      if (valid) {
        await ElMessageBox.confirm('确认保存？', '提示');
        if (isEmpty(id)) {
          await saveArticle({ ...article });
        } else {
          await updateArticle({ ...article, id: Number(id) });
        }
        ElMessage.success('保存成功！');
        router.push({ path: '/admin/article' });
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
    if (id) {
      getArticleData();
    }
  }

  onMounted(getSortAndLabelData);
</script>

<style scoped>
  .my-tag {
    margin-bottom: 20px;
    width: 100%;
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
  }

  .table-td-thumb {
    border-radius: 8px;
    width: 40px;
    height: 40px;
  }

  :deep(.el-form-item) {
    margin-bottom: 24px;
  }
</style>
