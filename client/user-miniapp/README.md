# 微信小程序图标说明

## TabBar 图标要求

微信小程序的 TabBar 图标需要使用 PNG 格式的图片文件，具体要求如下：

- **图标尺寸**：81px × 81px（推荐）
- **图标格式**：PNG 格式
- **图标大小**：不超过 40KB

## 所需图标文件

请准备以下图标文件，放置在 `client/user-miniapp/assets/icons/` 目录下：

1. **首页图标**
   - `home.png` - 未选中状态（灰色 #999999）
   - `home-active.png` - 选中状态（蓝色 #4A90E2）

2. **订单图标**
   - `order.png` - 未选中状态（灰色 #999999）
   - `order-active.png` - 选中状态（蓝色 #4A90E2）

3. **我的图标**
   - `profile.png` - 未选中状态（灰色 #999999）
   - `profile-active.png` - 选中状态（蓝色 #4A90E2）

4. **其他图标**
   - `location.png` - 定位图标
   - `right.png` - 右箭头图标

## 图标设计建议

- 使用简洁的线性图标风格
- 保持图标风格统一
- 未选中状态使用灰色（#999999）
- 选中状态使用品牌色（#4A90E2）

## 如何打开小程序

1. 下载并安装 [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
2. 打开微信开发者工具
3. 选择"小程序"项目
4. 导入项目目录：`c:\Users\wg\Desktop\乡顺行\client\user-miniapp`
5. 填写 AppID（可使用测试号）
6. 点击"导入"即可预览小程序

## 项目结构

```
client/user-miniapp/
├── assets/
│   ├── images/
│   │   └── logo.png          # 平台Logo
│   └── icons/
│       ├── home.png          # 首页图标
│       ├── home-active.png   # 首页选中图标
│       ├── order.png         # 订单图标
│       ├── order-active.png  # 订单选中图标
│       ├── profile.png       # 我的图标
│       ├── profile-active.png # 我的选中图标
│       ├── location.png      # 定位图标
│       └── right.png         # 右箭头图标
├── pages/
│   ├── index/                # 首页
│   ├── order/                # 下单页
│   ├── order-detail/         # 订单详情
│   ├── my-orders/            # 我的订单
│   ├── profile/              # 个人中心
│   └── phone-call/           # 电话叫车
├── app.js                    # 小程序入口
├── app.json                  # 小程序配置
└── app.wxss                  # 全局样式
```

## 功能说明

### 用户小程序功能

1. **首页**
   - 地图定位
   - 起点终点选择
   - 乘客数量选择
   - 预约时间设置
   - 备注信息填写
   - 价格预估
   - 立即叫车
   - 电话叫车

2. **订单管理**
   - 订单列表
   - 订单详情
   - 订单状态跟踪

3. **个人中心**
   - 用户信息
   - 常用地址
   - 设置

### 司机小程序功能

1. **首页**
   - 接单大厅
   - 订单推送
   - 导航功能

2. **订单管理**
   - 进行中的订单
   - 历史订单

3. **个人中心**
   - 司机信息
   - 收入统计
   - 设置