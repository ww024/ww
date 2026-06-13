<template>
  <div class="vehicles-page">
    <el-card>
      <template #header>
        <span>车辆管理</span>
      </template>

      <el-table :data="vehicles" style="width: 100%">
        <el-table-column prop="plateNumber" label="车牌号" width="120" />
        <el-table-column prop="driverName" label="司机" width="100" />
        <el-table-column prop="vehicleType" label="类型" width="100" />
        <el-table-column prop="brand" label="品牌" width="100" />
        <el-table-column prop="model" label="型号" width="100" />
        <el-table-column prop="seatCount" label="座位数" width="80" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="scope">
            <el-tag :type="getStatusType(scope.row.status)">
              {{ getStatusText(scope.row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="scope">
            <el-button type="primary" size="small" link>查看</el-button>
            <el-button type="success" size="small" link>审核</el-button>
          </template>
        </el-table-column>
      </el-table>

      <el-pagination
        class="pagination"
        background
        layout="total, sizes, prev, pager, next, jumper"
        :total="50"
        :page-sizes="[10, 20, 50]"
      />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const vehicles = ref([
  {
    plateNumber: '鲁A12345',
    driverName: '王师傅',
    vehicleType: '轿车',
    brand: '大众',
    model: '朗逸',
    seatCount: 5,
    status: 'approved'
  },
  {
    plateNumber: '鲁B67890',
    driverName: '赵师傅',
    vehicleType: 'SUV',
    brand: '丰田',
    model: '卡罗拉',
    seatCount: 5,
    status: 'pending'
  }
]);

const getStatusType = (status: string) => {
  const types: any = {
    pending: 'warning',
    approved: 'success',
    rejected: 'danger'
  };
  return types[status] || 'info';
};

const getStatusText = (status: string) => {
  const texts: any = {
    pending: '待审核',
    approved: '已通过',
    rejected: '已拒绝'
  };
  return texts[status] || status;
};
</script>

<style scoped lang="scss">
.vehicles-page {
  .pagination {
    margin-top: 20px;
    justify-content: flex-end;
  }
}
</style>