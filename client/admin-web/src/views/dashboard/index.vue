<template>
  <div class="dashboard">
    <!-- 顶部统计卡片 -->
    <div class="stats-grid">
      <div class="stat-card card-blue">
        <div class="card-icon">
          <el-icon><Document /></el-icon>
        </div>
        <div class="card-content">
          <div class="card-value">{{ stats.todayOrders }}</div>
          <div class="card-label">今日订单</div>
          <div class="card-trend trend-up">
            <el-icon><Top /></el-icon>
            <span>+12%</span>
          </div>
        </div>
        <div class="card-decoration"></div>
      </div>

      <div class="stat-card card-green">
        <div class="card-icon">
          <el-icon><User /></el-icon>
        </div>
        <div class="card-content">
          <div class="card-value">{{ stats.activeDrivers }}</div>
          <div class="card-label">在线司机</div>
          <div class="card-trend trend-up">
            <el-icon><Top /></el-icon>
            <span>+8%</span>
          </div>
        </div>
        <div class="card-decoration"></div>
      </div>

      <div class="stat-card card-orange">
        <div class="card-icon">
          <el-icon><Money /></el-icon>
        </div>
        <div class="card-content">
          <div class="card-value">¥{{ stats.todayIncome }}</div>
          <div class="card-label">今日收入</div>
          <div class="card-trend trend-up">
            <el-icon><Top /></el-icon>
            <span>+15%</span>
          </div>
        </div>
        <div class="card-decoration"></div>
      </div>

      <div class="stat-card card-purple">
        <div class="card-icon">
          <el-icon><Location /></el-icon>
        </div>
        <div class="card-content">
          <div class="card-value">{{ stats.servicePoints }}</div>
          <div class="card-label">服务点</div>
          <div class="card-trend trend-stable">
            <el-icon><Minus /></el-icon>
            <span>稳定</span>
          </div>
        </div>
        <div class="card-decoration"></div>
      </div>
    </div>

    <!-- 主要内容区 -->
    <el-row :gutter="30">
      <!-- 实时订单监控 -->
      <el-col :span="16">
        <el-card class="monitor-card">
          <template #header>
            <div class="card-header">
              <div class="header-title">
                <el-icon class="title-icon"><Monitor /></el-icon>
                <span>实时订单监控</span>
              </div>
              <div class="header-actions">
                <el-button type="primary" size="small" round>
                  <el-icon><Refresh /></el-icon>
                  刷新
                </el-button>
              </div>
            </div>
          </template>

          <el-table :data="recentOrders" class="custom-table">
            <el-table-column prop="orderNo" label="订单号" width="150">
              <template #default="scope">
                <span class="order-no">{{ scope.row.orderNo }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="startLocation" label="起点">
              <template #default="scope">
                <div class="location-cell">
                  <el-icon class="location-icon start"><Location /></el-icon>
                  <span>{{ scope.row.startLocation }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="endLocation" label="终点">
              <template #default="scope">
                <div class="location-cell">
                  <el-icon class="location-icon end"><Location /></el-icon>
                  <span>{{ scope.row.endLocation }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="status" label="状态" width="120">
              <template #default="scope">
                <el-tag :type="getStatusType(scope.row.status)" effect="dark" class="status-tag">
                  {{ getStatusText(scope.row.status) }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="price" label="价格" width="100">
              <template #default="scope">
                <span class="price-text">¥{{ scope.row.price }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="createdAt" label="创建时间" width="150">
              <template #default="scope">
                <span class="time-text">{{ scope.row.createdAt }}</span>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>

      <!-- 快速操作 -->
      <el-col :span="8">
        <el-card class="actions-card">
          <template #header>
            <div class="card-header">
              <div class="header-title">
                <el-icon class="title-icon"><Operation /></el-icon>
                <span>快速操作</span>
              </div>
            </div>
          </template>

          <div class="action-grid">
            <div class="action-item" @click="handleAction('new-order')">
              <el-icon class="action-icon"><Plus /></el-icon>
              <span>新建订单</span>
            </div>
            <div class="action-item" @click="handleAction('add-driver')">
              <el-icon class="action-icon"><UserFilled /></el-icon>
              <span>添加司机</span>
            </div>
            <div class="action-item" @click="handleAction('add-point')">
              <el-icon class="action-icon"><Location /></el-icon>
              <span>添加服务点</span>
            </div>
            <div class="action-item" @click="handleAction('export')">
              <el-icon class="action-icon"><Download /></el-icon>
              <span>导出数据</span>
            </div>
          </div>
        </el-card>

        <!-- 系统通知 -->
        <el-card class="notifications-card">
          <template #header>
            <div class="card-header">
              <div class="header-title">
                <el-icon class="title-icon"><Bell /></el-icon>
                <span>系统通知</span>
              </div>
              <el-badge :value="5" class="notification-badge" />
            </div>
          </template>

          <div class="notification-list">
            <div class="notification-item">
              <el-icon class="notification-icon success"><SuccessFilled /></el-icon>
              <div class="notification-content">
                <div class="notification-title">订单完成</div>
                <div class="notification-desc">订单 RR20240101001 已完成</div>
              </div>
              <span class="notification-time">10分钟前</span>
            </div>
            <div class="notification-item">
              <el-icon class="notification-icon warning"><WarningFilled /></el-icon>
              <div class="notification-content">
                <div class="notification-title">司机审核</div>
                <div class="notification-desc">新司机申请待审核</div>
              </div>
              <span class="notification-time">30分钟前</span>
            </div>
            <div class="notification-item">
              <el-icon class="notification-icon info"><InfoFilled /></el-icon>
              <div class="notification-content">
                <div class="notification-title">系统更新</div>
                <div class="notification-desc">系统已更新至v1.0.1</div>
              </div>
              <span class="notification-time">1小时前</span>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 出行热力图 -->
    <el-card class="heatmap-card">
      <template #header>
        <div class="card-header">
          <div class="header-title">
            <el-icon class="title-icon"><TrendCharts /></el-icon>
            <span>出行热力分析</span>
          </div>
          <div class="header-info">
            <el-tag type="info" effect="plain">实时更新</el-tag>
          </div>
        </div>
      </template>

      <div class="heatmap-placeholder">
        <div class="placeholder-content">
          <el-icon class="placeholder-icon"><MapLocation /></el-icon>
          <div class="placeholder-text">
            <h3>出行热力图展示区域</h3>
            <p>集成地图服务后显示实时出行热力分布</p>
          </div>
          <div class="placeholder-stats">
            <div class="stat-item">
              <span class="stat-label">热门区域</span>
              <span class="stat-value">县城中心</span>
            </div>
            <div class="stat-item">
              <span class="stat-label">活跃时段</span>
              <span class="stat-value">07:00-09:00</span>
            </div>
            <div class="stat-item">
              <span class="stat-label">覆盖村庄</span>
              <span class="stat-value">28个</span>
            </div>
          </div>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { ElMessage } from 'element-plus';

const stats = ref({
  todayOrders: 156,
  activeDrivers: 42,
  todayIncome: 3250,
  servicePoints: 28
});

const recentOrders = ref([
  {
    orderNo: 'RR20240101001',
    startLocation: '张家庄村',
    endLocation: '县城中心',
    status: 'completed',
    price: 25,
    createdAt: '2024-01-01 10:30'
  },
  {
    orderNo: 'RR20240101002',
    startLocation: '李家湾',
    endLocation: '镇卫生院',
    status: 'in_progress',
    price: 18,
    createdAt: '2024-01-01 11:15'
  },
  {
    orderNo: 'RR20240101003',
    startLocation: '王家屯',
    endLocation: '县城车站',
    status: 'accepted',
    price: 32,
    createdAt: '2024-01-01 11:45'
  },
  {
    orderNo: 'RR20240101004',
    startLocation: '赵家沟',
    endLocation: '镇政府',
    status: 'pending',
    price: 20,
    createdAt: '2024-01-01 12:00'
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

const handleAction = (action: string) => {
  ElMessage.success(`执行操作：${action}`);
};

onMounted(() => {
  // 加载统计数据
});
</script>

<style scoped lang="scss">
.dashboard {
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
    margin-bottom: 30px;
  }

  .stat-card {
    background: #fff;
    border-radius: 16px;
    padding: 25px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    position: relative;
    overflow: hidden;
    transition: all 0.3s;

    &:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
    }

    .card-icon {
      width: 60px;
      height: 60px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 15px;

      .el-icon {
        font-size: 30px;
        color: #fff;
      }
    }

    .card-content {
      .card-value {
        font-size: 32px;
        font-weight: 700;
        color: #333;
        margin-bottom: 8px;
      }

      .card-label {
        font-size: 14px;
        color: #666;
        margin-bottom: 10px;
      }

      .card-trend {
        display: flex;
        align-items: center;
        gap: 5px;
        font-size: 12px;

        &.trend-up {
          color: #27AE60;
        }

        &.trend-stable {
          color: #999;
        }
      }
    }

    .card-decoration {
      position: absolute;
      top: -20px;
      right: -20px;
      width: 100px;
      height: 100px;
      border-radius: 50%;
      opacity: 0.1;
    }

    &.card-blue {
      .card-icon {
        background: linear-gradient(135deg, #4A90E2 0%, #357ABD 100%);
      }
      .card-decoration {
        background: #4A90E2;
      }
    }

    &.card-green {
      .card-icon {
        background: linear-gradient(135deg, #27AE60 0%, #229954 100%);
      }
      .card-decoration {
        background: #27AE60;
      }
    }

    &.card-orange {
      .card-icon {
        background: linear-gradient(135deg, #F39C12 0%, #E67E22 100%);
      }
      .card-decoration {
        background: #F39C12;
      }
    }

    &.card-purple {
      .card-icon {
        background: linear-gradient(135deg, #9B59B6 0%, #8E44AD 100%);
      }
      .card-decoration {
        background: #9B59B6;
      }
    }
  }

  .monitor-card,
  .actions-card,
  .notifications-card,
  .heatmap-card {
    margin-bottom: 30px;
    border-radius: 16px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .header-title {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 16px;
        font-weight: 600;
        color: #333;

        .title-icon {
          font-size: 20px;
          color: #4A90E2;
        }
      }
    }

    .custom-table {
      .order-no {
        color: #4A90E2;
        font-weight: 500;
      }

      .location-cell {
        display: flex;
        align-items: center;
        gap: 8px;

        .location-icon {
          font-size: 16px;

          &.start {
            color: #27AE60;
          }

          &.end {
            color: #E74C3C;
          }
        }
      }

      .status-tag {
        border-radius: 12px;
      }

      .price-text {
        color: #E74C3C;
        font-weight: 600;
        font-size: 16px;
      }

      .time-text {
        color: #999;
        font-size: 13px;
      }
    }
  }

  .actions-card {
    .action-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 15px;

      .action-item {
        background: linear-gradient(135deg, #f5f7fa 0%, #e8ecef 100%);
        border-radius: 12px;
        padding: 20px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        cursor: pointer;
        transition: all 0.3s;

        &:hover {
          background: linear-gradient(135deg, #4A90E2 0%, #27AE60 100%);
          color: #fff;
          transform: translateY(-3px);

          .action-icon {
            color: #fff;
          }
        }

        .action-icon {
          font-size: 24px;
          color: #4A90E2;
        }

        span {
          font-size: 14px;
          font-weight: 500;
        }
      }
    }
  }

  .notifications-card {
    .notification-badge {
      margin-left: 10px;
    }

    .notification-list {
      .notification-item {
        display: flex;
        align-items: center;
        padding: 15px;
        border-radius: 10px;
        background: #f8f9fa;
        margin-bottom: 10px;
        transition: all 0.3s;

        &:hover {
          background: #e8ecef;
        }

        .notification-icon {
          font-size: 20px;
          margin-right: 15px;

          &.success {
            color: #27AE60;
          }

          &.warning {
            color: #F39C12;
          }

          &.info {
            color: #4A90E2;
          }
        }

        .notification-content {
          flex: 1;

          .notification-title {
            font-size: 14px;
            font-weight: 600;
            color: #333;
            margin-bottom: 5px;
          }

          .notification-desc {
            font-size: 12px;
            color: #666;
          }
        }

        .notification-time {
          font-size: 12px;
          color: #999;
        }
      }
    }
  }

  .heatmap-card {
    .heatmap-placeholder {
      height: 400px;
      background: linear-gradient(135deg, #f5f7fa 0%, #e8ecef 100%);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;

      .placeholder-content {
        text-align: center;

        .placeholder-icon {
          font-size: 80px;
          color: #4A90E2;
          margin-bottom: 20px;
        }

        .placeholder-text {
          h3 {
            font-size: 18px;
            color: #333;
            margin-bottom: 10px;
          }

          p {
            font-size: 14px;
            color: #666;
          }
        }

        .placeholder-stats {
          display: flex;
          justify-content: center;
          gap: 30px;
          margin-top: 30px;

          .stat-item {
            display: flex;
            flex-direction: column;
            gap: 5px;

            .stat-label {
              font-size: 12px;
              color: #999;
            }

            .stat-value {
              font-size: 16px;
              font-weight: 600;
              color: #4A90E2;
            }
          }
        }
      }
    }
  }
}
</style>