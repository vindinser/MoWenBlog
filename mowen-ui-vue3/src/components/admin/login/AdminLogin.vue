<template>
  <div class="login-page" :style="pageStyle">
    <!-- 背景装饰光斑 -->
    <div class="page-orb orb-left" />
    <div class="page-orb orb-right" />

    <div class="login-shell">
      <!-- 品牌区 -->
      <section class="brand-panel">
        <div class="brand-orb orb-1" />
        <div class="brand-orb orb-2" />

        <div class="brand-content">
          <div class="brand-logo">
            <el-avatar :size="54" :src="webInfoStore.webInfo.avatar || ''">M</el-avatar>
          </div>
          <h1 class="brand-name">MOWEN</h1>
          <p class="brand-slogan">记录生活 · 分享代码</p>

          <ul class="brand-points">
            <li>
              <span class="point-icon"><el-icon><Lock /></el-icon></span>
              <span>加密传输，安全可靠</span>
            </li>
            <li>
              <span class="point-icon"><el-icon><Odometer /></el-icon></span>
              <span>一站式后台管理</span>
            </li>
            <li>
              <span class="point-icon"><el-icon><Document /></el-icon></span>
              <span>文章 · 评论 · 分类 · 资源</span>
            </li>
          </ul>
        </div>

        <div class="brand-footer">MOWEN Blog &copy; 2026</div>
      </section>

      <!-- 表单区 -->
      <section class="form-panel">
        <div class="form-head">
          <h2>欢迎回来</h2>
          <p>登录 MOWEN 后台管理系统</p>
        </div>

        <el-form
          ref="formRef"
          :model="form"
          :rules="rules"
          class="login-form"
          @keyup.enter="handleLogin"
        >
          <el-form-item prop="account">
            <el-input
              v-model="form.account"
              placeholder="请输入账号"
              size="large"
              class="login-input"
            >
              <template #prefix>
                <el-icon><User /></el-icon>
              </template>
            </el-input>
          </el-form-item>
          <el-form-item prop="password">
            <el-input
              v-model="form.password"
              type="password"
              placeholder="请输入密码"
              size="large"
              show-password
              class="login-input"
            >
              <template #prefix>
                <el-icon><Lock /></el-icon>
              </template>
            </el-input>
          </el-form-item>
          <el-form-item class="login-action">
            <el-button
              type="primary"
              size="large"
              class="login-btn"
              :loading="loading"
              @click="handleLogin"
            >
              登 录
            </el-button>
          </el-form-item>
        </el-form>

        <div class="form-footer">MOWEN Blog &copy; 2026</div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
  /**
   * 管理员登录页
   * @description 左右分栏品牌卡，账号密码登录，AES 加密传输，登录后跳转重定向地址
   * @author ZhangShuang
   * @date 2026-12-29
   */
  import { ref, reactive, computed, onMounted } from 'vue';
  import { useRouter, useRoute } from 'vue-router';
  import { useAdminStore } from '@/stores/admin';
  import { useWebInfoStore } from '@/stores/webInfo';
  import { useSysConfigStore } from '@/stores/sysConfig';
  import { ElMessage } from 'element-plus';
  import { User, Lock, Odometer, Document } from '@element-plus/icons-vue';
  import type { FormInstance } from 'element-plus';

  const router = useRouter();
  const route = useRoute();
  const adminStore = useAdminStore();
  const webInfoStore = useWebInfoStore();
  const sysConfigStore = useSysConfigStore();

  const formRef = ref<FormInstance>();
  const loading = ref(false);
  const form = reactive({ account: '', password: '' });

  const rules = {
    account: [{ required: true, message: '请输入账号', trigger: 'blur' }],
    password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
  };

  const bgImage = computed(() => {
    const prefix = sysConfigStore.sysConfig?.webStaticResourcePrefix;
    const cover = webInfoStore.webInfo.randomCover?.[0] || '';
    if (prefix && cover) return cover;
    return '';
  });

  const pageStyle = computed(() => {
    if (bgImage.value) {
      return { '--bg-image': `url(${bgImage.value})` };
    }
    return {};
  });

  /**
   * 执行管理员登录
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function handleLogin() {
    if (!form.account.trim() || !form.password.trim()) {
      ElMessage.error('请输入账号或密码！');
      return;
    }
    loading.value = true;
    try {
      await adminStore.login(form.account.trim(), form.password.trim());
      form.account = '';
      form.password = '';
      const redirect = (route.query.redirect as string) || '/admin/welcome';
      router.push({ path: redirect });
    } catch (error: any) {
      ElMessage.error(error.message || '登录失败');
    } finally {
      loading.value = false;
    }
  }

  /**
   * 从本地存储恢复站点信息与系统配置
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function restoreStorage() {
    webInfoStore.restoreFromStorage();
    sysConfigStore.restoreFromStorage();
  }

  onMounted(restoreStorage);
</script>

<style scoped>
  .login-page {
    position: relative;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    overflow: hidden;
    background: var(--app-gradient);
    background-size: 200% 200%;
    animation: gradientShift 15s ease infinite;
  }

  .login-page[style*='--bg-image'] {
    background-image: var(--bg-image);
    background-size: cover;
    background-position: center;
    background-attachment: fixed;
  }

  .login-page[style*='--bg-image']::before {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(15, 23, 42, 0.45);
    backdrop-filter: blur(4px);
  }

  @keyframes gradientShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  /* 背景装饰光斑 */
  .page-orb {
    position: absolute;
    border-radius: 50%;
    pointer-events: none;
    filter: blur(10px);
  }

  .orb-left {
    width: 380px;
    height: 380px;
    left: -120px;
    bottom: -140px;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.16), transparent 68%);
    animation: drift 12s ease-in-out infinite;
  }

  .orb-right {
    width: 320px;
    height: 320px;
    right: -100px;
    top: -110px;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.14), transparent 68%);
    animation: drift 14s ease-in-out infinite reverse;
  }

  @keyframes drift {
    0%, 100% { transform: translateY(0) translateX(0); }
    50% { transform: translateY(-24px) translateX(12px); }
  }

  .login-shell {
    position: relative;
    display: flex;
    width: 100%;
    max-width: 900px;
    min-height: 540px;
    border-radius: 28px;
    overflow: hidden;
    background: #fff;
    box-shadow:
      0 0 0 1px rgba(255, 255, 255, 0.14),
      0 40px 90px rgba(23, 12, 64, 0.45);
    animation: shellIn 0.6s cubic-bezier(0.23, 1, 0.32, 1);
    z-index: 1;
  }

  @keyframes shellIn {
    from { opacity: 0; transform: translateY(28px) scale(0.97); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }

  /* 品牌区 */
  .brand-panel {
    position: relative;
    flex: 0 0 43%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 52px 42px;
    background: linear-gradient(155deg, #6366f1 0%, #8b5cf6 55%, #a855f7 100%);
    color: #fff;
    overflow: hidden;
  }

  /* 点阵纹理 */
  .brand-panel::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: radial-gradient(rgba(255, 255, 255, 0.16) 1px, transparent 1px);
    background-size: 24px 24px;
    opacity: 0.55;
    pointer-events: none;
  }

  .brand-orb {
    position: absolute;
    border-radius: 50%;
    pointer-events: none;
  }

  .orb-1 {
    width: 240px;
    height: 240px;
    top: -80px;
    right: -80px;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.3), transparent 68%);
  }

  .orb-2 {
    width: 200px;
    height: 200px;
    bottom: -70px;
    left: -60px;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.22), transparent 68%);
  }

  .brand-content {
    position: relative;
    z-index: 1;
  }

  .brand-logo {
    margin-bottom: 20px;
  }

  .brand-logo :deep(.el-avatar) {
    background: rgba(255, 255, 255, 0.16);
    border: 2px solid rgba(255, 255, 255, 0.55);
    color: #fff;
    font-weight: 700;
    font-size: 22px;
    box-shadow: 0 10px 26px rgba(23, 12, 64, 0.3);
    backdrop-filter: blur(8px);
  }

  .brand-name {
    font-size: 34px;
    font-weight: 800;
    letter-spacing: 3px;
    margin: 0 0 8px;
  }

  .brand-slogan {
    font-size: 14px;
    letter-spacing: 2px;
    opacity: 0.88;
    margin: 0 0 36px;
  }

  .brand-points {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .brand-points li {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 11px 14px;
    border-radius: 12px;
    font-size: 13px;
    background: rgba(255, 255, 255, 0.12);
    border: 1px solid rgba(255, 255, 255, 0.18);
    backdrop-filter: blur(6px);
  }

  .point-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    border-radius: 9px;
    background: rgba(255, 255, 255, 0.2);
    font-size: 15px;
  }

  .brand-footer {
    position: absolute;
    left: 42px;
    bottom: 26px;
    font-size: 12px;
    opacity: 0.65;
    z-index: 1;
  }

  /* 表单区 */
  .form-panel {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 52px 48px;
    color: var(--app-text);
  }

  .form-head {
    margin-bottom: 32px;
  }

  .form-head h2 {
    position: relative;
    font-size: 27px;
    font-weight: 700;
    margin: 0 0 12px;
    color: var(--app-text);
  }

  .form-head h2::after {
    content: '';
    display: block;
    width: 38px;
    height: 4px;
    margin-top: 10px;
    border-radius: 2px;
    background: linear-gradient(135deg, #667eea, #764ba2);
  }

  .form-head p {
    font-size: 14px;
    color: var(--app-text-secondary);
    margin: 0;
  }

  .login-form {
    margin-bottom: 6px;
  }

  .login-input :deep(.el-input__wrapper) {
    border-radius: 12px;
    padding: 4px 14px;
    background: #f8fafc;
    box-shadow: 0 0 0 1px #eef0f5 inset;
    transition: box-shadow 0.25s, background 0.25s;
  }

  .login-input :deep(.el-input__wrapper:hover) {
    box-shadow: 0 0 0 1px #c7d2fe inset;
  }

  .login-input :deep(.el-input__wrapper.is-focus) {
    background: #fff;
    box-shadow: 0 0 0 2px #c7d2fe inset, 0 0 0 4px rgba(99, 102, 241, 0.12);
  }

  .login-input :deep(.el-input__inner) {
    height: 46px;
    font-size: 15px;
  }

  .login-input :deep(.el-input__prefix .el-icon) {
    color: #9ca3af;
    font-size: 17px;
  }

  .login-action .el-form-item__content {
    display: block;
  }

  .login-btn {
    position: relative;
    overflow: hidden;
    width: 100%;
    height: 48px;
    border-radius: 12px;
    font-size: 16px;
    font-weight: 600;
    letter-spacing: 4px;
  }

  .login-btn::after {
    content: '';
    position: absolute;
    top: 0;
    left: -80%;
    width: 50%;
    height: 100%;
    background: linear-gradient(105deg, transparent, rgba(255, 255, 255, 0.35), transparent);
    transition: left 0.55s ease;
  }

  .login-btn:hover::after {
    left: 130%;
  }

  .form-footer {
    margin-top: 24px;
    text-align: center;
    font-size: 12px;
    color: var(--app-text-muted);
  }

  /* 移动端：只保留表单区 */
  @media (max-width: 768px) {
    .login-shell {
      max-width: 420px;
      min-height: unset;
    }

    .brand-panel {
      display: none;
    }

    .form-panel {
      padding: 38px 28px;
    }
  }
</style>
