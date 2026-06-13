<template>
  <div class="drivers-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>司机管理</span>
          <el-button type="primary" size="small">添加司机</el-button>
        </div>
      </template>

      <!-- 搜索栏 -->
      <el-form :inline="true" class="search-form">
        <el-form-item label="司机状态">
          <el-select v-model="searchForm.status" placeholder="请选择" clearable>
            <el-option label="待审核" value="pending" />
            <el-option label="已通过" value="approved" />
            <el-option label="已拒绝" value="rejected" />
            <el-option label="已禁用" value="banned" />
          </el-select>
        </el-form-item>

        <el-form-item label="在线状态">
          <el-select v-model="searchForm.isOnline" placeholder="请选择" clearable>
            <el-option label="在线" value="true" />
            <el-option label="离线" value="false" />
          </el-select>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 司机列表 -->
      <el-table :data="drivers" style="width: 100%">
        <el-table-column prop="name" label="姓名" width="100" />
        <el-table-column prop="phone" label="手机号" width="120" />
        <el-table-column prop="plateNumber" label="车牌号" width="120" />
        <el-table-column prop="vehicleType" label="车型" width="100" />
        <el-table-column prop="rating" label="评分" width="80">
          <template #default="scope">
            <el-rate v-model="scope.row.rating" disabled />
          </template>
        </el-table-column>
        <el-table-column prop="totalOrders" label="订单数" width="80" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="scope">
            <el-tag :type="getStatusType(scope.row.status)">
              {{ getStatusText(scope.row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="isOnline" label="在线" width="80">
          <template #default="scope">
            <el-tag :type="scope.row.isOnline ? 'success' : 'info'">
              {{ scope.row.isOnline ? '在线' : '离线' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="scope">
            <el-button type="primary" size="small" link>查看</el-button>
            <el-button type="success" size="small" link>审核</el-button>
            <el-button type="danger" size="small" link>禁用</el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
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
import { ref, reactive } from 'vue';

const searchForm = reactive({
  status: '',
  isOnline: ''
});

const drivers = ref([
  {
    name: '王师傅',
    phone: '13800138001',
    plateNumber: '鲁A12345',
    vehicleType: '轿车',
    rating: 4.8,
    totalOrders: 156,
    status: 'approved',
    isOnline: true
  },
  {
    name: '赵师傅',
    phone: '13800138002',
    plateNumber: '鲁B67890',
    vehicleType: 'SUV',
    rating: 4.5,
    totalOrders: 98,
    status: 'approved',
    isOnline: false
  }
]);

const getStatusType = (status: string) => {
  const types: any = {
    pending: 'warning',
    approved: 'success',
    rejected: 'danger',
    banned: 'info'
  };
  return types[status] || 'info';
};

const getStatusText = (status: string) => {
  const texts: any = {
    pending: '待审核',
    approved: '已通过',
    rejected: '已拒绝',
    banned: '已禁用'
  };
  return texts[status] || status;
};

const handleSearch = () => {
  console.log('搜索:', searchForm);
};

const handleReset = () => {
  searchForm.status = '';
  searchForm.isOnline = '';
};
</script>

<style scoped lang="scss">
.drivers-page {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .search-form {
    margin-bottom: 20px;
  }

  .pagination {
    margin-top: 20px;
    justify-content: flex-end;
  }
}
</style>