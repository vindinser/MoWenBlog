<template>
  <div class="login-page" :style="pageStyle">
    <div class="login-card">
      <div class="card-glow"></div>
      <div class="card-header">
        <div class="site-avatar">
          <el-avatar :size="56" :src="webInfoStore.webInfo.avatar || ''" />
        </div>
        <h2 class="site-title">MOWEN 后台管理</h2>
        <p class="site-subtitle">欢迎回来，管理员</p>
      </div>

      <el-form ref="formRef" :model="form" :rules="rules" class="login-form" @keyup.enter="handleLogin">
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
        <el-form-item>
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

      <div class="card-footer">
        <span>MOWEN Blog &copy; 2026</span>
      </div>
    </div>

    <!-- 装饰粒子 -->
    <div class="particles">
      <span v-for="i in 20" :key="i" :style="particleStyle(i)"></span>
    </div>
  </div>
</template>

<script setup lang="ts">
  /**
   * 管理员登录页
   * @description 账号密码登录，AES 加密传输，登录后跳转重定向地址
   * @author ZhangShuang
   * @date 2026-12-29
   */
  import { ref, reactive, computed, onMounted } from 'vue';
  import { useRouter, useRoute } from 'vue-router';
  import { useAdminStore } from '@/stores/admin';
  import { useWebInfoStore } from '@/stores/webInfo';
  import { useSysConfigStore } from '@/stores/sysConfig';
  import { ElMessage } from 'element-plus';
  import { User, Lock } from '@element-plus/icons-vue';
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
   * 生成装饰粒子样式
   * @param {number} i - 粒子序号
   * @returns {object} 随机位置与动画样式
   * @author ZhangShuang
   * @date 2026-12-29
   */
  function particleStyle(i: number) {
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const size = Math.random() * 4 + 2;
    const delay = Math.random() * 5;
    const duration = Math.random() * 10 + 10;
    return {
      left: `${x}%`,
      top: `${y}%`,
      width: `${size}px`,
      height: `${size}px`,
      animationDelay: `${delay}s`,
      animationDuration: `${duration}s`
    };
  }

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
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
    background-size: 200% 200%;
    animation: gradientShift 15s ease infinite;
  }

  .login-page[style*='--bg-image'] {
    background-image: var(--bg-image);
    background-size: cover;
    background-position: center;
    background-attachment: fixed;
  }

  @keyframes gradientShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .login-card {
    position: relative;
    width: 400px;
    max-width: 90vw;
    padding: 48px 40px 32px;
    background: rgba(255, 255, 255, 0.85);
    backdrop-filter: blur(20px);
    border-radius: 20px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.5) inset;
    z-index: 1;
    animation: cardIn 0.6s cubic-bezier(0.23, 1, 0.32, 1);
  }

  @keyframes cardIn {
    from { opacity: 0; transform: translateY(30px) scale(0.95); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }

  .card-glow {
    position: absolute;
    top: -2px;
    left: 50%;
    transform: translateX(-50%);
    width: 120px;
    height: 4px;
    background: linear-gradient(90deg, #667eea, #764ba2, #f093fb);
    border-radius: 0 0 4px 4px;
  }

  .card-header {
    text-align: center;
    margin-bottom: 32px;
  }

  .site-avatar {
    display: inline-block;
    margin-bottom: 16px;
  }

  .site-avatar :deep(.el-avatar) {
    border: 3px solid rgba(255, 255, 255, 0.8);
    box-shadow: 0 4px 20px rgba(102, 126, 234, 0.3);
  }

  .site-title {
    font-size: 24px;
    font-weight: 700;
    color: #1a1a2e;
    margin: 0 0 6px;
    letter-spacing: 1px;
  }

  .site-subtitle {
    font-size: 14px;
    color: #8c8c9e;
    margin: 0;
  }

  .login-form {
    margin-bottom: 8px;
  }

  .login-input :deep(.el-input__wrapper) {
    border-radius: 12px;
    padding: 4px 16px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    transition: box-shadow 0.3s;
  }

  .login-input :deep(.el-input__wrapper:hover) {
    box-shadow: 0 2px 12px rgba(102, 126, 234, 0.15);
  }

  .login-input :deep(.el-input__wrapper.is-focus) {
    box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.3), 0 2px 12px rgba(102, 126, 234, 0.15);
  }

  .login-input :deep(.el-input__inner) {
    height: 44px;
    font-size: 15px;
  }

  .login-input :deep(.el-input__prefix .el-icon) {
    color: #b0b0c0;
    font-size: 18px;
  }

  .login-btn {
    width: 100%;
    height: 48px;
    border-radius: 12px;
    font-size: 16px;
    font-weight: 600;
    letter-spacing: 4px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border: none;
    transition: all 0.3s;
    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
  }

  .login-btn:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(102, 126, 234, 0.5);
  }

  .login-btn:active {
    transform: translateY(0);
  }

  .card-footer {
    text-align: center;
    font-size: 12px;
    color: #b0b0c0;
    margin-top: 20px;
  }

  .particles {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 0;
  }

  .particles span {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.3);
    animation: float linear infinite;
  }

  @keyframes float {
    0%, 100% { transform: translateY(0) scale(1); opacity: 0.3; }
    50% { transform: translateY(-20px) scale(1.5); opacity: 0.6; }
  }

  @media (max-width: 480px) {
    .login-card {
      padding: 36px 24px 24px;
    }

    .site-title {
      font-size: 20px;
    }
  }
</style>
