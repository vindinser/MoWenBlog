<template>
  <div>
    <el-tag effect="dark" class="my-tag">统计信息</el-tag>

    <!-- 总览 -->
    <div>
      <div class="history-title">总览</div>
      <div style="margin: 0 auto; display: flex; justify-content: center">
        <div class="history-name" style="line-height: 35px">总访问量:</div>
        <div style="color: var(--app-primary); font-weight: bold; font-size: 30px; line-height: 35px">
          {{ historyInfo.ip_history_count }}
        </div>
      </div>
      <div class="myCenter">
        <div>
          <div class="history-name" style="margin-top: 15px">省份访问TOP10</div>
          <el-table :data="historyInfo.ip_history_province">
            <el-table-column type="index" align="center" width="60" />
            <el-table-column prop="province" align="center" label="省份" width="140" />
            <el-table-column prop="num" align="center" label="数量" width="100" />
          </el-table>
        </div>
        <div>
          <div class="history-name" style="margin-top: 15px">IP访问TOP10</div>
          <el-table :data="historyInfo.ip_history_ip">
            <el-table-column type="index" align="center" width="60" />
            <el-table-column prop="ip" align="center" label="IP" width="140" />
            <el-table-column prop="num" align="center" label="数量" width="100" />
          </el-table>
        </div>
      </div>
    </div>

    <!-- 今日访问 -->
    <div>
      <div class="history-title">今日访问</div>
      <div class="myCenter">
        <div>
          <div style="margin: 0 auto; display: flex; justify-content: center">
            <div class="history-name" style="line-height: 35px">今日访问量：</div>
            <div style="color: var(--app-primary); font-weight: bold; font-size: 30px; line-height: 35px">
              {{ historyInfo.ip_count_today }}
            </div>
          </div>
          <div>
            <div class="history-name" style="margin-top: 15px">今日访问省份统计</div>
            <el-table :data="historyInfo.province_today">
              <el-table-column type="index" align="center" width="60" />
              <el-table-column prop="province" align="center" label="省份" width="140" />
              <el-table-column prop="num" align="center" label="数量" width="100" />
            </el-table>
          </div>
        </div>
      </div>
    </div>

    <!-- 昨日访问 -->
    <div>
      <div class="history-title">昨日访问</div>
      <div style="margin: 0 auto; display: flex; justify-content: center">
        <div class="history-name" style="line-height: 35px">昨日访问量：</div>
        <div style="color: var(--app-primary); font-weight: bold; font-size: 30px; line-height: 35px">
          {{ historyInfo.ip_count_yest }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  /**
   * 数据看板页面
   * @description 展示总览、今日访问、昨日访问统计信息
   * @author ZhangShuang
   * @date 2026-12-29
   */
  import { ref, onMounted } from 'vue';
  import { getHistoryInfo } from '@/api/admin/webInfo';

  const historyInfo = ref<any>({});

  /**
   * 获取访问统计信息
   * @author ZhangShuang
   * @date 2026-12-29
   */
  async function getData() {
    try {
      const res = await getHistoryInfo();
      if (res.data) historyInfo.value = res.data;
    } catch (e) {
      // handled by interceptor
    }
  }

  onMounted(getData);
</script>

<style scoped>
  .my-tag {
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

  .history-title {
    margin: 18px auto 16px;
    text-align: center;
    padding: 8px 20px;
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: #fff;
    font-weight: 600;
    border-radius: 999px;
    width: 150px;
    font-size: 14px;
  }

  .history-name {
    font-size: 16px;
    font-weight: 600;
    margin: 0 10px 10px 0;
    text-align: center;
    color: var(--app-text);
  }

  .myCenter {
    display: flex;
    text-align: center;
    margin: 0 auto;
  }

  @media screen and (max-width: 800px) {
    .myCenter {
      display: unset;
    }
  }
</style>
