# 城乡智慧出行服务平台

## 项目简介
城乡智慧出行服务平台是一个面向县域城乡的出行服务解决方案，为农村居民提供便捷、合规、透明的出行服务。

## 技术栈

### 前端
- **青年用户端**：微信小程序（原生/uni-app）
- **司机作业端**：微信小程序
- **管理后台**：Vue3 + Element Plus + TypeScript

### 后端
- **API服务**：Node.js + Express + TypeScript
- **数据库**：MySQL + Redis
- **消息队列**：RabbitMQ
- **地图服务**：腾讯地图/高德地图API
- **第三方服务**：
  - 语音识别：腾讯云ASR/阿里云ASR
  - 短信服务：阿里云短信/腾讯云短信
  - 支付服务：微信支付

## 项目结构

```
├── client/                 # 前端项目
│   ├── user-miniapp/       # 青年用户端小程序
│   ├── driver-miniapp/     # 司机作业端小程序
│   └── admin-web/          # 政府管理后台
├── server/                 # 后端服务
│   ├── api/                # API服务
│   ├── algorithm/          # 核心算法服务
│   └── third-party/        # 第三方服务集成
├── database/               # 数据库脚本
├── docs/                   # 项目文档
└── deploy/                 # 部署配置
```

## 核心功能模块

### 1. 用户端功能
- [x] 地图可视化
- [x] 一键下单
- [x] 订单追踪
- [x] 微信支付
- [x] 返程预约

### 2. 司机端功能
- [x] 接单抢单
- [x] 导航功能
- [x] 实时位置上传
- [x] 返程匹配
- [x] 收益统计

### 3. 管理后台功能
- [x] 订单监控
- [x] 司机管理
- [x] 数据分析
- [x] 运营配置
- [x] 系统设置

### 4. 核心算法
- [x] 就近抢单派单算法
- [x] 城乡双向返程匹配算法
- [x] 早晚潮汐客流预测算法

### 5. 第三方服务集成
- [x] ASR语音识别
- [x] 自动化短信
- [x] 微信支付
- [x] 地图定位

## 快速开始

### 环境要求
- Node.js >= 16.0.0
- MySQL >= 8.0
- Redis >= 6.0
- 微信开发者工具

### 安装依赖
```bash
# 安装后端依赖
cd server
npm install

# 安装前端依赖
cd client/user-miniapp
npm install

cd client/driver-miniapp
npm install

cd client/admin-web
npm install
```

### 配置文件
复制配置文件模板并修改：
```bash
cp server/.env.example server/.env
```

### 启动服务
```bash
# 启动后端服务
cd server
npm run dev

# 启动管理后台
cd client/admin-web
npm run dev
```

## 开发进度

- [x] 项目架构设计
- [ ] 数据库设计
- [ ] API接口开发
- [ ] 用户端小程序开发
- [ ] 司机端小程序开发
- [ ] 管理后台开发
- [ ] 核心算法实现
- [ ] 第三方服务集成
- [ ] 测试与部署

## 许可证
MIT License