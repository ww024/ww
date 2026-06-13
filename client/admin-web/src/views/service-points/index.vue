<template>
  <div class="service-points-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>服务点管理</span>
          <el-button type="primary" size="small">添加服务点</el-button>
        </div>
      </template>

      <el-table :data="servicePoints" style="width: 100%">
        <el-table-column prop="name" label="名称" width="150" />
        <el-table-column prop="village" label="村庄" width="120" />
        <el-table-column prop="address" label="地址" />
        <el-table-column prop="contactPerson" label="联系人" width="100" />
        <el-table-column prop="contactPhone" label="电话" width="120" />
        <el-table-column prop="type" label="类型" width="120">
          <template #default="scope">
            <el-tag>{{ getTypeText(scope.row.type) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="scope">
            <el-tag :type="scope.row.status === 'active' ? 'success' : 'info'">
              {{ scope.row.status === 'active' ? '启用' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="scope">
            <el-button type="primary" size="small" link>查看</el-button>
            <el-button type="primary" size="small" link>编辑</el-button>
          </template>
        </el-table-column>
      </el-table>

      <el-pagination
        class="pagination"
        background
        layout="total, sizes, prev, pager, next, jumper"
        :total="30"
        :page-sizes="[10, 20, 30]"
      />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const servicePoints = ref([
  {
    name: '张家庄便民点',
    village: '张家庄村',
    address: '张家庄村村委会',
    contactPerson: '张主任',
    contactPhone: '13800138001',
    type: 'village_committee',
    status: 'active'
  },
  {
    name: '李家湾小卖部',
    village: '李家湾',
    address: '李家湾村口小卖部',
    contactPerson: '李老板',
    contactPhone: '13800138002',
    type: 'store',
    status: 'active'
  }
]);

const getTypeText = (type: string) => {
  const texts: any = {
    village_committee: '村委会',
    store: '小卖部',
    other: '其他'
  };
  return texts[type] || type;
};
</script>

<style scoped lang="scss">
.service-points-page {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .pagination {
    margin-top: 20px;
    justify-content: flex-end;
  }
}
</style>