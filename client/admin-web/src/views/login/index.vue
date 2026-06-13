<template>
  <div class="login-container">
    <div class="login-background">
      <div class="bg-shape shape-1"></div>
      <div class="bg-shape shape-2"></div>
      <div class="bg-shape shape-3"></div>
    </div>

    <div class="login-box">
      <div class="login-header">
        <div class="logo-container">
          <img src="/logo.png" alt="乡顺行" class="logo" />
        </div>
        <h1>城乡智慧出行服务平台</h1>
        <p class="subtitle">管理后台登录</p>
      </div>

      <el-form :model="loginForm" :rules="rules" ref="loginFormRef" class="login-form">
        <el-form-item prop="username">
          <el-input
            v-model="loginForm.username"
            placeholder="请输入用户名"
            prefix-icon="User"
            size="large"
            class="custom-input"
          />
        </el-form-item>

        <el-form-item prop="password">
          <el-input
            v-model="loginForm.password"
            type="password"
            placeholder="请输入密码"
            prefix-icon="Lock"
            size="large"
            show-password
            class="custom-input"
          />
        </el-form-item>

        <el-form-item>
          <el-button
            type="primary"
            size="large"
            @click="handleLogin"
            :loading="loading"
            class="login-btn"
          >
            登录系统
          </el-button>
        </el-form-item>
      </el-form>

      <div class="login-features">
        <div class="feature-item">
          <el-icon><Location /></el-icon>
          <span>全域覆盖</span>
        </div>
        <div class="feature-item">
          <el-icon><User /></el-icon>
          <span>便民服务</span>
        </div>
        <div class="feature-item">
          <el-icon><ShieldCheck /></el-icon>
          <span>安全可靠</span>
        </div>
      </div>

      <div class="login-footer">
        <p>© 2024 乡顺行 - 让城乡出行更便捷</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';

const router = useRouter();
const loginFormRef = ref();
const loading = ref(false);

const loginForm = reactive({
  username: '',
  password: ''
});

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
};

const handleLogin = async () => {
  try {
    await loginFormRef.value.validate();

    loading.value = true;

    setTimeout(() => {
      if (loginForm.username === 'admin' && loginForm.password === 'admin123') {
        localStorage.setItem('token', 'mock_token_12345');
        localStorage.setItem('username', loginForm.username);

        ElMessage.success('登录成功，欢迎回来！');
        router.push('/dashboard');
      } else {
        ElMessage.error('用户名或密码错误，请重试');
      }
      loading.value = false;
    }, 1000);
  } catch (error) {
    loading.value = false;
  }
};
</script>

<style scoped lang="scss">
.login-container {
  width: 100%;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.login-background {
  position: absolute;
  width: 100%;
  height: 100%;

  .bg-shape {
    position: absolute;
    border-radius: 50%;
    opacity: 0.1;

    &.shape-1 {
      width: 300px;
      height: 300px;
      background: #4A90E2;
      top: -100px;
      left: -100px;
      animation: float 6s ease-in-out infinite;
    }

    &.shape-2 {
      width: 400px;
      height: 400px;
      background: #27AE60;
      bottom: -150px;
      right: -150px;
      animation: float 8s ease-in-out infinite reverse;
    }

    &.shape-3 {
      width: 200px;
      height: 200px;
      background: #FF6B6B;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      animation: pulse 4s ease-in-out infinite;
    }
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-20px);
  }
}

@keyframes pulse {
  0%, 100% {
    transform: translate(-50%, -50%) scale(1);
  }
  50% {
    transform: translate(-50%, -50%) scale(1.1);
  }
}

.login-box {
  width: 420px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  padding: 50px 40px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);
  position: relative;
  z-index: 10;
}

.login-header {
  text-align: center;
  margin-bottom: 40px;

  .logo-container {
    margin-bottom: 20px;

    .logo {
      width: 180px;
      height: auto;
      filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1));
    }
  }

  h1 {
    font-size: 26px;
    color: #333;
    margin-bottom: 10px;
    font-weight: 600;
  }

  .subtitle {
    font-size: 14px;
    color: #666;
    font-weight: 400;
  }
}

.login-form {
  .custom-input {
    .el-input__wrapper {
      border-radius: 10px;
      background-color: #f8f9fa;
      transition: all 0.3s;

      &:hover {
        background-color: #fff;
      }
    }
  }

  .login-btn {
    width: 100%;
    height: 50px;
    border-radius: 25px;
    font-size: 16px;
    font-weight: 600;
    background: linear-gradient(135deg, #4A90E2 0%, #27AE60 100%);
    border: none;
    transition: all 0.3s;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(74, 144, 226, 0.4);
    }

    &:active {
      transform: translateY(0);
    }
  }
}

.login-features {
  display: flex;
  justify-content: space-around;
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid #eee;

  .feature-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;

    .el-icon {
      font-size: 24px;
      color: #4A90E2;
    }

    span {
      font-size: 12px;
      color: #666;
    }
  }
}

.login-footer {
  text-align: center;
  margin-top: 30px;

  p {
    font-size: 12px;
    color: #999;
  }
}
</style>