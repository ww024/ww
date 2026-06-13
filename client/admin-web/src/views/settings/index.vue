<template>
  <div class="settings-page">
    <el-card>
      <template #header>
        <span>系统设置</span>
      </template>

      <el-form :model="settings" label-width="120px" class="settings-form">
        <el-divider content-position="left">运价设置</el-divider>

        <el-form-item label="起步价">
          <el-input-number v-model="settings.basePrice" :min="0" :precision="2" />
          <span class="unit">元</span>
        </el-form-item>

        <el-form-item label="每公里价格">
          <el-input-number v-model="settings.pricePerKm" :min="0" :precision="2" />
          <span class="unit">元</span>
        </el-form-item>

        <el-divider content-position="left">订单设置</el-divider>

        <el-form-item label="订单超时时间">
          <el-input-number v-model="settings.orderTimeout" :min="60" :max="600" />
          <span class="unit">秒</span>
        </el-form-item>

        <el-form-item label="司机接单半径">
          <el-input-number v-model="settings.driverRadius" :min="1000" :max="10000" />
          <span class="unit">米</span>
        </el-form-item>

        <el-divider content-position="left">平台设置</el-divider>

        <el-form-item label="平台抽成比例">
          <el-input-number v-model="settings.commissionRate" :min="0" :max="0.3" :precision="2" :step="0.01" />
          <span class="unit">%</span>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="handleSave">保存设置</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { ElMessage } from 'element-plus';

const settings = ref({
  basePrice: 5,
  pricePerKm: 2,
  orderTimeout: 300,
  driverRadius: 5000,
  commissionRate: 0.1
});

const handleSave = () => {
  ElMessage.success('设置已保存');
};

const handleReset = () => {
  settings.value = {
    basePrice: 5,
    pricePerKm: 2,
    orderTimeout: 300,
    driverRadius: 5000,
    commissionRate: 0.1
  };
  ElMessage.info('设置已重置');
};
</script>

<style scoped lang="scss">
.settings-page {
  .settings-form {
    .unit {
      margin-left: 10px;
      color: #999;
    }
  }
}
</style>