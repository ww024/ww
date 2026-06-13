<template>
  <div class="users-page">
    <el-card>
      <template #header>
        <span>用户管理</span>
      </template>

      <el-table :data="users" style="width: 100%">
        <el-table-column prop="name" label="姓名" width="100" />
        <el-table-column prop="phone" label="手机号" width="120" />
        <el-table-column prop="village" label="所属村庄" />
        <el-table-column prop="isElderly" label="老年人" width="80">
          <template #default="scope">
            <el-tag :type="scope.row.isElderly ? 'warning' : 'info'">
              {{ scope.row.isElderly ? '是' : '否' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="totalOrders" label="订单数" width="80" />
        <el-table-column prop="createdAt" label="注册时间" width="180" />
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
        :total="100"
        :page-sizes="[10, 20, 50, 100]"
      />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const users = ref([
  {
    name: '张大爷',
    phone: '13900139001',
    village: '张家庄村',
    isElderly: true,
    totalOrders: 25,
    createdAt: '2023-12-01'
  },
  {
    name: '李大妈',
    phone: '13900139002',
    village: '李家湾',
    isElderly: true,
    totalOrders: 18,
    createdAt: '2023-12-05'
  }
]);
</script>

<style scoped lang="scss">
.users-page {
  .pagination {
    margin-top: 20px;
    justify-content: flex-end;
  }
}
</style>