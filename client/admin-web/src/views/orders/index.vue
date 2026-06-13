<template>
  <div class="orders-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>订单管理</span>
          <el-button type="primary" size="small">导出数据</el-button>
        </div>
      </template>

      <!-- 搜索栏 -->
      <el-form :inline="true" class="search-form">
        <el-form-item label="订单状态">
          <el-select v-model="searchForm.status" placeholder="请选择" clearable>
            <el-option label="待接单" value="pending" />
            <el-option label="已接单" value="accepted" />
            <el-option label="进行中" value="in_progress" />
            <el-option label="已完成" value="completed" />
            <el-option label="已取消" value="cancelled" />
          </el-select>
        </el-form-item>

        <el-form-item label="日期范围">
          <el-date-picker
            v-model="searchForm.dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
          />
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 订单列表 -->
      <el-table :data="orders" style="width: 100%">
        <el-table-column prop="orderNo" label="订单号" width="180" />
        <el-table-column prop="userName" label="用户" width="100" />
        <el-table-column prop="driverName" label="司机" width="100" />
        <el-table-column prop="startLocation" label="起点" />
        <el-table-column prop="endLocation" label="终点" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="scope">
            <el-tag :type="getStatusType(scope.row.status)">
              {{ getStatusText(scope.row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="price" label="价格" width="100">
          <template #default="scope">¥{{ scope.row.price }}</template>
        </el-table-column>
        <el-table-column prop="createdAt" label="创建时间" width="180" />
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="scope">
            <el-button type="primary" size="small" link>查看</el-button>
            <el-button type="danger" size="small" link>取消</el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <el-pagination
        class="pagination"
        background
        layout="total, sizes, prev, pager, next, jumper"
        :total="100"
        :page-sizes="[10, 20, 50, 100]"
      />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';

const searchForm = reactive({
  status: '',
  dateRange: []
});

const orders = ref([
  {
    orderNo: 'RR20240101001',
    userName: '张大爷',
    driverName: '王师傅',
    startLocation: '张家庄村',
    endLocation: '县城中心',
    status: 'completed',
    price: 25,
    createdAt: '2024-01-01 10:30'
  },
  {
    orderNo: 'RR20240101002',
    userName: '李大妈',
    driverName: '赵师傅',
    startLocation: '李家湾',
    endLocation: '镇卫生院',
    status: 'in_progress',
    price: 18,
    createdAt: '2024-01-01 11:15'
  }
]);

const getStatusType = (status: string) => {
  const types: any = {
    pending: 'warning',
    accepted: 'primary',
    in_progress: 'success',
    completed: 'info',
    cancelled: 'danger'
  };
  return types[status] || 'info';
};

const getStatusText = (status: string) => {
  const texts: any = {
    pending: '待接单',
    accepted: '已接单',
    in_progress: '进行中',
    completed: '已完成',
    cancelled: '已取消'
  };
  return texts[status] || status;
};

const handleSearch = () => {
  console.log('搜索:', searchForm);
};

const handleReset = () => {
  searchForm.status = '';
  searchForm.dateRange = [];
};
</script>

<style scoped lang="scss">
.orders-page {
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