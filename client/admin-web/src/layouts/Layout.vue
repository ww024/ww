<template>
  <div class="layout">
    <el-container>
      <!-- 侧边栏 -->
      <el-aside width="220px" class="sidebar">
        <div class="logo">
          <img src="/favicon.svg" alt="logo" class="logo-icon" />
          <div class="logo-text">
            <span class="title">乡顺行</span>
            <span class="subtitle">管理后台</span>
          </div>
        </div>

        <el-menu
          :default-active="activeMenu"
          :router="true"
          class="sidebar-menu"
        >
          <el-menu-item index="/dashboard">
            <el-icon><DataAnalysis /></el-icon>
            <span>数据概览</span>
          </el-menu-item>

          <el-menu-item index="/orders">
            <el-icon><Document /></el-icon>
            <span>订单管理</span>
          </el-menu-item>

          <el-menu-item index="/drivers">
            <el-icon><User /></el-icon>
            <span>司机管理</span>
          </el-menu-item>

          <el-menu-item index="/users">
            <el-icon><UserFilled /></el-icon>
            <span>用户管理</span>
          </el-menu-item>

          <el-menu-item index="/vehicles">
            <el-icon><Van /></el-icon>
            <span>车辆管理</span>
          </el-menu-item>

          <el-menu-item index="/service-points">
            <el-icon><Location /></el-icon>
            <span>服务点管理</span>
          </el-menu-item>

          <el-menu-item index="/statistics">
            <el-icon><TrendCharts /></el-icon>
            <span>统计分析</span>
          </el-menu-item>

          <el-menu-item index="/settings">
            <el-icon><Setting /></el-icon>
            <span>系统设置</span>
          </el-menu-item>
        </el-menu>

        <div class="sidebar-footer">
          <div class="version-info">
            <el-icon><InfoFilled /></el-icon>
            <span>v1.0.0</span>
          </div>
        </div>
      </el-aside>

      <!-- 主内容区 -->
      <el-container>
        <!-- 头部 -->
        <el-header class="header">
          <div class="header-left">
            <el-breadcrumb separator="/">
              <el-breadcrumb-item :to="{ path: '/dashboard' }">首页</el-breadcrumb-item>
              <el-breadcrumb-item>{{ currentRoute?.meta?.title }}</el-breadcrumb-item>
            </el-breadcrumb>
          </div>

          <div class="header-center">
            <div class="quick-actions">
              <el-button type="primary" size="small" round>
                <el-icon><Plus /></el-icon>
                新建订单
              </el-button>
              <el-button type="success" size="small" round>
                <el-icon><Refresh /></el-icon>
                刷新数据
              </el-button>
            </div>
          </div>

          <div class="header-right">
            <div class="notification">
              <el-badge :value="12" class="item">
                <el-button circle>
                  <el-icon><Bell /></el-icon>
                </el-button>
              </el-badge>
            </div>

            <el-dropdown @command="handleCommand">
              <div class="user-info">
                <el-avatar :size="36" class="avatar">
                  <el-icon><UserFilled /></el-icon>
                </el-avatar>
                <div class="user-details">
                  <span class="username">{{ username }}</span>
                  <span class="role">管理员</span>
                </div>
                <el-icon class="dropdown-icon"><ArrowDown /></el-icon>
              </div>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="profile">
                    <el-icon><User /></el-icon>
                    个人中心
                  </el-dropdown-item>
                  <el-dropdown-item command="settings">
                    <el-icon><Setting /></el-icon>
                    系统设置
                  </el-dropdown-item>
                  <el-dropdown-item divided command="logout">
                    <el-icon><SwitchButton /></el-icon>
                    退出登录
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
        </el-header>

        <!-- 内容 -->
        <el-main class="main">
          <router-view v-slot="{ Component }">
            <transition name="fade" mode="out-in">
              <component :is="Component" />
            </transition>
          </router-view>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { ElMessage, ElMessageBox } from 'element-plus';

const router = useRouter();
const route = useRoute();

const activeMenu = computed(() => route.path);
const currentRoute = computed(() => route);
const username = computed(() => localStorage.getItem('username') || '管理员');

const handleCommand = (command: string) => {
  switch (command) {
    case 'profile':
      router.push('/profile');
      break;
    case 'settings':
      router.push('/settings');
      break;
    case 'logout':
      ElMessageBox.confirm('确定要退出登录吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        router.push('/login');
        ElMessage.success('退出成功');
      });
      break;
  }
};
</script>

<style scoped lang="scss">
.layout {
  height: 100vh;
}

.sidebar {
  background: linear-gradient(180deg, #2c3e50 0%, #1a252f 100%);
  overflow-y: auto;
  position: relative;

  .logo {
    height: 70px;
    display: flex;
    align-items: center;
    padding: 15px 20px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    background: rgba(255, 255, 255, 0.05);

    .logo-icon {
      width: 40px;
      height: 40px;
      margin-right: 12px;
      filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
    }

    .logo-text {
      display: flex;
      flex-direction: column;

      .title {
        font-size: 18px;
        font-weight: 600;
        color: #fff;
        letter-spacing: 1px;
      }

      .subtitle {
        font-size: 12px;
        color: rgba(255, 255, 255, 0.6);
        margin-top: 2px;
      }
    }
  }

  .sidebar-menu {
    border: none;
    background: transparent;

    .el-menu-item {
      color: rgba(255, 255, 255, 0.7);
      transition: all 0.3s;
      margin: 8px 12px;
      border-radius: 8px;

      &:hover {
        background: rgba(255, 255, 255, 0.1);
        color: #fff;
      }

      &.is-active {
        background: linear-gradient(135deg, #4A90E2 0%, #27AE60 100%);
        color: #fff;
        box-shadow: 0 4px 12px rgba(74, 144, 226, 0.3);
      }

      .el-icon {
        font-size: 18px;
        margin-right: 10px;
      }
    }
  }

  .sidebar-footer {
    position: absolute;
    bottom: 20px;
    width: 100%;
    padding: 10px 20px;

    .version-info {
      display: flex;
      align-items: center;
      gap: 8px;
      color: rgba(255, 255, 255, 0.5);
      font-size: 12px;

      .el-icon {
        font-size: 14px;
      }
    }
  }
}

.header {
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 30px;
  height: 70px;

  .header-left {
    .el-breadcrumb {
      font-size: 14px;
    }
  }

  .header-center {
    .quick-actions {
      display: flex;
      gap: 10px;

      .el-button {
        transition: all 0.3s;

        &:hover {
          transform: translateY(-2px);
        }
      }
    }
  }

  .header-right {
    display: flex;
    align-items: center;
    gap: 20px;

    .notification {
      .el-button {
        border: none;
        background: #f5f5f5;

        &:hover {
          background: #e8e8e8;
        }
      }
    }

    .user-info {
      display: flex;
      align-items: center;
      cursor: pointer;
      padding: 8px 12px;
      border-radius: 10px;
      transition: all 0.3s;

      &:hover {
        background: #f5f5f5;
      }

      .avatar {
        background: linear-gradient(135deg, #4A90E2 0%, #27AE60 100%);
        color: #fff;
        margin-right: 10px;
      }

      .user-details {
        display: flex;
        flex-direction: column;

        .username {
          font-size: 14px;
          font-weight: 500;
          color: #333;
        }

        .role {
          font-size: 12px;
          color: #999;
        }
      }

      .dropdown-icon {
        margin-left: 8px;
        color: #999;
        transition: transform 0.3s;
      }

      &:hover .dropdown-icon {
        transform: rotate(180deg);
      }
    }
  }
}

.main {
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: 30px;
  overflow-y: auto;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>