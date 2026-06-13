<template>
  <div class="statistics-page">
    <el-row :gutter="20">
      <!-- 订单统计 -->
      <el-col :span="12">
        <el-card>
          <template #header>
            <span>订单统计</span>
          </template>
          <div class="chart-placeholder">
            <el-icon size="80"><TrendCharts /></el-icon>
            <p>订单趋势图</p>
          </div>
        </el-card>
      </el-col>

      <!-- 收入统计 -->
      <el-col :span="12">
        <el-card>
          <template #header>
            <span>收入统计</span>
          </template>
          <div class="chart-placeholder">
            <el-icon size="80"><Money /></el-icon>
            <p>收入趋势图</p>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 客流预测 -->
    <el-card class="prediction-card">
      <template #header>
        <span>客流预测</span>
      </template>
      <el-table :data="predictions" style="width: 100%">
        <el-table-column prop="hour" label="时段" width="100" />
        <el-table-column prop="predictedOrders" label="预测订单数" width="120" />
        <el-table-column prop="suggestedDrivers" label="建议司机数" width="120" />
        <el-table-column prop="level" label="客流等级" width="100">
          <template #default="scope">
            <el-tag :type="getLevelType(scope.row.level)">
              {{ getLevelText(scope.row.level) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="reason" label="建议" />
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const predictions = ref([
  { hour: '07:00-09:00', predictedOrders: 25, suggestedDrivers: 12, level: 'high', reason: '早高峰，建议增加司机' },
  { hour: '09:00-11:00', predictedOrders: 15, suggestedDrivers: 8, level: 'medium', reason: '正常时段' },
  { hour: '11:00-13:00', predictedOrders: 20, suggestedDrivers: 10, level: 'medium', reason: '午间时段' },
  { hour: '17:00-19:00', predictedOrders: 30, suggestedDrivers: 15, level: 'high', reason: '晚高峰，建议增加司机' },
  { hour: '19:00-21:00', predictedOrders: 10, suggestedDrivers: 5, level: 'low', reason: '夜间时段' }
]);

const getLevelType = (level: string) => {
  const types: any = {
    high: 'danger',
    medium: 'warning',
    low: 'info'
  };
  return types[level] || 'info';
};

const getLevelText = (level: string) => {
  const texts: any = {
    high: '高峰',
    medium: '正常',
    low: '低谷'
  };
  return texts[level] || level;
};
</script>

<style scoped lang="scss">
.statistics-page {
  .chart-placeholder {
    height: 300px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: #f5f5f5;
    border-radius: 4px;

    .el-icon {
      color: #999;
    }

    p {
      margin-top: 20px;
      color: #999;
    }
  }

  .prediction-card {
    margin-top: 20px;
  }
}
</style>