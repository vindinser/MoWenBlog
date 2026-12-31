<template>
  <div class="sidebar">
    <div class="sidebar-scroll">
      <el-menu class="sidebar-el-menu"
               unique-opened
               background-color="#ffffff"
               text-color="#606266"
               active-text-color="#4f46e5"
               :default-active="$router.currentRoute.path"
               router>
        <template v-for="item in items">
          <template v-if="isBoss || !item.isBoss">
            <template v-if="item.subs">
              <el-submenu :index="item.index" :key="item.index">
                <template slot="title">
                  <i :class="item.icon"></i>
                  <span>{{ item.title }}</span>
                </template>
                <template v-for="subItem in item.subs">
                  <el-submenu v-if="subItem.subs" :index="subItem.index" :key="subItem.index + '-submenu'">
                    <template slot="title">
                      <span>{{ subItem.title }}</span>
                    </template>
                    <el-menu-item v-for="threeItem in subItem.subs" :key="threeItem.index" :index="threeItem.index">
                      <span>{{ threeItem.title }}</span>
                    </el-menu-item>
                  </el-submenu>
                  <el-menu-item v-else :index="subItem.index" :key="subItem.index + '-item'">
                    <span>{{ subItem.title }}</span>
                  </el-menu-item>
                </template>
              </el-submenu>
            </template>
            <template v-else>
              <el-menu-item :index="item.index" :key="item.index">
                <i :class="item.icon"></i>
                <span>{{ item.title }}</span>
              </el-menu-item>
            </template>
          </template>
        </template>
      </el-menu>
    </div>
  </div>
</template>

<script>
  export default {
    data() {
      return {
        isBoss: this.$store.state.currentAdmin.isBoss,
        items: [{
          icon: "el-icon-s-home",
          index: "/main",
          title: "系统首页",
          isBoss: true
        }, {
          icon: "el-icon-s-tools",
          index: "/webEdit",
          title: "网站设置",
          isBoss: true
        }, {
          icon: "el-icon-user-solid",
          index: "/userList",
          title: "用户管理",
          isBoss: true
        }, {
          icon: "el-icon-postcard",
          index: "/postList",
          title: "文章管理",
          isBoss: false
        }, {
          icon: "el-icon-notebook-2",
          index: "/sortList",
          title: "分类管理",
          isBoss: true
        }, {
          icon: "el-icon-notebook-1",
          index: "/configList",
          title: "配置管理",
          isBoss: true
        }, {
          icon: "el-icon-edit-outline",
          index: "/commentList",
          title: "评论管理",
          isBoss: false
        }, {
          icon: "el-icon-s-comment",
          index: "/treeHoleList",
          title: "留言管理",
          isBoss: true
        }, {
          icon: "el-icon-paperclip",
          index: "/resourceList",
          title: "资源管理",
          isBoss: true
        }, {
          icon: "el-icon-bank-card",
          index: "/resourcePathList",
          title: "资源聚合",
          isBoss: true
        }, {
          icon: "el-icon-sugar",
          index: "/loveList",
          title: "表白墙",
          isBoss: true
        }]
      }
    },

    computed: {},

    watch: {},

    created() {

    },

    mounted() {

    },

    methods: {}
  }
</script>

<style scoped>

  .sidebar {
    display: flex;
    flex-direction: column;
    position: absolute;
    left: 0;
    top: 70px;
    bottom: 0;
    width: 150px;
    background: var(--admin-card-bg);
    border-right: 1px solid var(--admin-border);
    transition: width .3s ease-in-out;
    z-index: 100;
    user-select: none;
    overflow: hidden;
  }

  .sidebar.collapsed {
    width: 56px;
  }

  .sidebar-scroll {
    flex: 1;
    overflow-y: auto;
    overflow-x: hidden;
    padding: 10px 6px;
  }

  .sidebar-scroll::-webkit-scrollbar {
    width: 0;
  }

  .sidebar-el-menu >>> .el-menu {
    border-right: none;
    background: transparent;
  }

  .sidebar-el-menu >>> .el-menu-item {
    height: 44px;
    line-height: 44px;
    margin-bottom: 4px;
    border-radius: 10px;
    font-size: 14px;
    padding: 0 8px !important;
    transition: background .2s, color .2s;
  }

  .sidebar-el-menu >>> .el-menu-item:hover {
    background: #f5f7ff;
  }

  .sidebar-el-menu >>> .el-menu-item.is-active {
    background: linear-gradient(135deg, #eef2ff, #e0e7ff);
    color: var(--admin-primary);
    font-weight: 600;
  }

  .sidebar-el-menu >>> .el-menu-item i {
    font-size: 18px;
    margin-right: 6px;
  }

  .sidebar-el-menu >>> .el-submenu .el-submenu__title {
    height: 44px;
    line-height: 44px;
    margin-bottom: 4px;
    border-radius: 10px;
    font-size: 14px;
    padding: 0 8px !important;
  }

  .sidebar-el-menu >>> .el-submenu .el-submenu__title:hover {
    background: #f5f7ff;
  }

  .sidebar.collapsed .sidebar-el-menu >>> .el-menu-item,
  .sidebar.collapsed .sidebar-el-menu >>> .el-submenu .el-submenu__title {
    padding: 0 !important;
    justify-content: center;
  }

  .sidebar.collapsed .sidebar-scroll {
    padding: 10px 4px;
  }

  .sidebar.collapsed .sidebar-el-menu >>> .el-menu-item span,
  .sidebar.collapsed .sidebar-el-menu >>> .el-submenu .el-submenu__title span {
    display: none;
  }

  .sidebar-el-menu >>> .el-submenu .el-menu-item {
    height: 40px;
    line-height: 40px;
    margin-bottom: 2px;
    padding-left: 30px !important;
  }

  .sidebar-el-menu >>> .el-submenu .el-menu-item.is-active {
    background: var(--admin-primary-light);
    color: var(--admin-primary);
    font-weight: 500;
  }

</style>
