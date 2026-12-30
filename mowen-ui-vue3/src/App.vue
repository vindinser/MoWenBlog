<template>
  <router-view />
</template>

<script setup lang="ts">
  /**
   * 应用根组件
   * @description 渲染路由视图，定义全局样式重置
   * @author ZhangShuang
   * @date 2026-12-29
   */
</script>

<style>
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html, body, #app {
    height: 100%;
    overflow: hidden;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', Roboto, 'Helvetica Neue', Arial, sans-serif;
  }
</style>
