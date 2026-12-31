<template>
  <div class="my-header">
    <div class="header-left">
      <div class="logo-mark">M</div>
      <div class="logo-text">
        MOWEN<span>后台管理</span>
      </div>
    </div>
    <div class="header-right">
      <div class="admin-index" @click="$router.push({path: '/'})">
        <svg viewBox="0 0 1024 1024" width="18" height="18" style="vertical-align: -3px;">
          <path d="M221.4 152.6h141.8V396h-141.8V152.6z" fill="#FAD996"></path>
          <path
            d="M363.4 152.6c-9-16.6-138.2-14.2-142 0-3 11.4-23.6 287 15.8 182.4 10.4-27.4 22.6-47.6 37.2-78.6 10.6-22.6 22-42.4 32.6-54.4 16.6-18.6 18 9.6 33.6 22.6 41.6 34.4 31.8-55.6 22.8-72z"
            fill="#F9F8F7"></path>
          <path
            d="M834.2 851c0 24.8-20.2 45-45 45H234.8c-24.8 0-45-20.2-45-45v-370h1.2l321.2-270 321.2 270h0.6l0.2 370z"
            fill="#FAD996"></path>
          <path d="M833.4 481l-321.2-270-1.8 1.6V896h278.8c24.8 0 45-20.2 45-45l-0.2-370h-0.6z"
                fill="#F7C872"></path>
          <path
            d="M62 548L432.6 166.2s81.2-90.6 171.8 0c79 79 343.6 400 343.6 400s-55.4 41-125.2 14.2c-37.8-14.4-118.2-68-133.4-150.8-11-60.2-45.8 29-60.8-38.2-9.4-42.2-67.2-96.6-67.2-96.6s-48.4-55.4-100.2 0c-13.8 14.8-11.4 134.6-44 128-26.4-5.2-20-105.6-27-81.2-9.6 33-25 61-54.4 47.2-33.2-15.6-42.4 79.6-64.8 112.8-17.2 25.4-23.8-45.8-40.4-29.2-21.2 21-2.4 94-39.4 108s-132.8-2-129.2-32.4z"
            fill="#F9F8F7"></path>
          <path
            d="M512 126.2v144c28.8 1 49.4 24.6 49.4 24.6s57.8 54.4 67.2 96.6c15 67.2 49.8-22 60.8 38.2 15.2 82.8 95.6 136.4 133.4 150.8 69.8 26.8 125.2-14.2 125.2-14.2s-264.6-321-343.6-400c-33.2-33.2-65.2-42-92.4-40z"
            fill="#EFEBE8"></path>
          <path d="M405.2 495h99.8v99.8h-99.8v-99.8zM405.2 609.2h99.8v99.8h-99.8v-99.8z" fill="#FB8A5D"></path>
          <path d="M519 495h99.8v99.8h-99.8v-99.8zM519 609.2h99.8v99.8h-99.8v-99.8z" fill="#EA6D4B"></path>
        </svg>
        <span>首页</span>
      </div>
      <div class="header-divider"></div>
      <div class="header-user-con">
        <el-dropdown placement="bottom">
          <div class="user-chip">
            <el-avatar class="user-avatar" :size="34"
                       :src="$store.state.currentAdmin.avatar">
            </el-avatar>
            <span class="user-name">{{ $store.state.currentAdmin.username || '管理员' }}</span>
            <i class="el-icon-arrow-down user-arrow"></i>
          </div>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item @click.native="logout()">退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    data() {
      return {}
    },

    computed: {},

    watch: {},

    created() {

    },

    mounted() {

    },

    methods: {
      logout() {
        this.$http.get(this.$constant.baseURL + "/user/logout", {}, true)
          .then((res) => {
          })
          .catch((error) => {
            this.$message({
              message: error.message,
              type: "error"
            });
          });
        this.$store.commit("loadCurrentAdmin", {});
        localStorage.removeItem("adminToken");
        this.$router.push({path: '/'});
      }
    }
  }
</script>

<style scoped>

  .my-header {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    height: 70px;
    padding: 0 28px;
    background: rgba(255, 255, 255, 0.85);
    backdrop-filter: blur(12px);
    box-shadow: 0 1px 0 var(--admin-border), 0 4px 16px rgba(31, 41, 55, 0.04);
    z-index: 200;
  }

  .header-left {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .logo-mark {
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
    background: var(--admin-gradient);
    color: #fff;
    font-weight: 700;
    font-size: 18px;
    box-shadow: 0 6px 14px rgba(102, 126, 234, 0.35);
  }

  .logo-text {
    display: flex;
    align-items: baseline;
    gap: 8px;
    font-size: 18px;
    font-weight: 700;
    letter-spacing: 1px;
    background: var(--admin-gradient);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .logo-text span {
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0;
    color: var(--admin-text-secondary);
    -webkit-text-fill-color: var(--admin-text-secondary);
  }

  .header-right {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .admin-index {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 8px 12px;
    border-radius: 10px;
    font-size: 14px;
    color: var(--admin-text-secondary);
    cursor: pointer;
    transition: background .2s, color .2s;
  }

  .admin-index:hover {
    background: var(--admin-primary-light);
    color: var(--admin-primary);
  }

  .header-divider {
    width: 1px;
    height: 22px;
    background: var(--admin-border);
  }

  .header-user-con {
    display: flex;
    align-items: center;
  }

  .user-chip {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 5px 10px;
    border-radius: 999px;
    cursor: pointer;
    transition: background .2s;
  }

  .user-chip:hover {
    background: #f5f7ff;
  }

  .user-chip >>> .el-avatar {
    box-shadow: 0 0 0 2px #fff, 0 0 0 3.5px #e0e7ff;
  }

  .user-name {
    font-size: 14px;
    font-weight: 500;
    color: var(--admin-text);
  }

  .user-arrow {
    font-size: 12px;
    color: var(--admin-text-secondary);
  }

</style>
