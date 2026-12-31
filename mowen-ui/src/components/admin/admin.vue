<template>
  <div class="admin-root">
    <myHeader></myHeader>
    <sidebar></sidebar>
    <div class="sidebar-toggle" @click="toggleSidebar()">
      <i :class="toggleIcon"></i>
    </div>
    <div class="content-box">
      <div class="admin-content">
        <router-view></router-view>
      </div>
    </div>
  </div>
</template>

<script>
  import myHeader from "./common/myHeader.vue";
  import sidebar from "./common/sidebar.vue";
  import "../../assets/css/admin.css";

  export default {
    components: {
      myHeader,
      sidebar
    },

    data() {
      return {
        isCollapse: this.$common.mobile()
      }
    },

    computed: {
      toggleIcon() {
        return this.isCollapse ? 'el-icon-arrow-right' : 'el-icon-arrow-left';
      }
    },

    watch: {},

    created() {
      let sysConfig = this.$store.state.sysConfig;
      if (!this.$common.isEmpty(sysConfig) && !this.$common.isEmpty(sysConfig['webStaticResourcePrefix'])) {
        let webStaticResourcePrefix = sysConfig['webStaticResourcePrefix'];
        const font = new FontFace("poetize-font", "url(" + webStaticResourcePrefix + "assets/font.woff2)");
        font.load();
        document.fonts.add(font);
      }
    },

    mounted() {
      this.collapse();
    },

    methods: {
      collapse() {
        if (this.isCollapse) {
          $(".sidebar").addClass("collapsed");
          $(".content-box").addClass("sidebar-collapsed");
          $(".sidebar-toggle").addClass("collapsed");
        } else {
          $(".sidebar").removeClass("collapsed");
          $(".content-box").removeClass("sidebar-collapsed");
          $(".sidebar-toggle").removeClass("collapsed");
        }
        this.isCollapse = !this.isCollapse;
      },
      toggleSidebar() {
        this.collapse();
      }
    }
  }
</script>

<style scoped>

  .admin-root {
    height: 100vh;
    overflow: hidden;
    background:
      radial-gradient(circle at 12% 8%, rgba(102, 126, 234, 0.1), transparent 34%),
      radial-gradient(circle at 88% 0%, rgba(118, 75, 162, 0.08), transparent 30%),
      var(--admin-bg);
  }

  .sidebar-toggle {
    position: absolute;
    top: 86px;
    left: 150px;
    transform: translateX(-50%);
    width: 26px;
    height: 26px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid #e5e7f0;
    border-radius: 50%;
    background: #fff;
    color: var(--admin-text-secondary);
    font-size: 12px;
    cursor: pointer;
    box-shadow: 0 2px 8px rgba(31, 41, 55, 0.12), 0 0 0 3px #fff;
    z-index: 150;
    transition: left .3s ease-in-out, color .2s, background .2s, border-color .2s;
  }

  .sidebar-toggle.collapsed {
    left: 56px;
  }

  .sidebar-toggle:hover {
    color: var(--admin-primary);
    background: var(--admin-primary-light);
    border-color: #c7d2fe;
  }

  .content-box {
    position: absolute;
    left: 150px;
    right: 0;
    top: 70px;
    bottom: 0;
    transition: left .3s ease-in-out;
  }

  .content-box.sidebar-collapsed {
    left: 56px;
  }

  .admin-content {
    width: auto;
    height: 100%;
    padding: 24px;
    overflow-y: scroll;
  }

  @media screen and (max-width: 550px) {
    .admin-content {
      padding: 5px;
    }
  }

</style>
