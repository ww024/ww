// pages/index/index.js
const app = getApp();

Page({
  data: {
    longitude: 116.397470,
    latitude: 39.908823,
    scale: 14,
    isOnline: false,
    markers: [],
    orders: [],
    currentOrder: null
  },

  onLoad() {
    this.getLocation();
    this.checkCurrentOrder();
  },

  onShow() {
    this.loadNearbyOrders();
  },

  // 获取当前位置
  getLocation() {
    wx.getLocation({
      type: 'gcj02',
      success: (res) => {
        this.setData({
          longitude: res.longitude,
          latitude: res.latitude
        });
      },
      fail: () => {
        wx.showModal({
          title: '提示',
          content: '需要获取您的位置信息，请授权',
          success: (res) => {
            if (res.confirm) {
              wx.openSetting();
            }
          }
        });
      }
    });
  },

  // 移动到当前位置
  moveToLocation() {
    const mapContext = wx.createMapContext('map', this);
    mapContext.moveToLocation();
  },

  // 切换上下线状态
  async toggleOnline(e) {
    const isOnline = e.detail.value;

    wx.showLoading({ title: isOnline ? '上线中...' : '下线中...' });

    try {
      await app.request({
        url: '/drivers/online-status',
        method: 'POST',
        data: { isOnline }
      });

      this.setData({ isOnline });
      app.globalData.isOnline = isOnline;

      wx.hideLoading();

      if (isOnline) {
        this.loadNearbyOrders();
        // 开始位置更新
        app.updateLocation();
      }

      wx.showToast({
        title: isOnline ? '已上线' : '已下线',
        icon: 'success'
      });
    } catch (error) {
      wx.hideLoading();
      wx.showToast({
        title: error.message || '操作失败',
        icon: 'none'
      });
      // 恢复原状态
      this.setData({ isOnline: !isOnline });
    }
  },

  // 加载附近订单
  async loadNearbyOrders() {
    if (!this.data.isOnline) return;

    try {
      const res = await app.request({
        url: '/orders/nearby',
        method: 'GET',
        data: {
          lat: this.data.latitude,
          lng: this.data.longitude,
          radius: 5000 // 5公里范围
        }
      });

      this.setData({
        orders: res.data.orders
      });

      // 更新地图标记
      this.updateMarkers(res.data.orders);
    } catch (error) {
      console.error('加载订单失败:', error);
    }
  },

  // 更新地图标记
  updateMarkers(orders) {
    const markers = orders.map((order, index) => ({
      id: index,
      latitude: order.startCoords.lat,
      longitude: order.startCoords.lng,
      iconPath: '/assets/icons/order-marker.png',
      width: 30,
      height: 30
    }));

    this.setData({ markers });
  },

  // 查看订单详情
  viewOrderDetail(e) {
    const order = e.currentTarget.dataset.order;
    wx.navigateTo({
      url: `/pages/order-detail/order-detail?orderId=${order.id}`
    });
  },

  // 接单
  async acceptOrder(e) {
    const order = e.currentTarget.dataset.order;

    wx.showModal({
      title: '确认接单',
      content: `确定要接这个订单吗？\n起点：${order.startLocation}\n终点：${order.endLocation}\n价格：¥${order.price}`,
      success: async (res) => {
        if (res.confirm) {
          wx.showLoading({ title: '接单中...' });

          try {
            await app.request({
              url: `/orders/${order.id}/accept`,
              method: 'POST',
              data: {
                driverId: app.globalData.driverInfo.id
              }
            });

            wx.hideLoading();
            wx.showToast({
              title: '接单成功',
              icon: 'success'
            });

            // 跳转到订单详情
            setTimeout(() => {
              wx.redirectTo({
                url: `/pages/order-detail/order-detail?orderId=${order.id}`
              });
            }, 1500);
          } catch (error) {
            wx.hideLoading();
            wx.showToast({
              title: error.message || '接单失败',
              icon: 'none'
            });
          }
        }
      }
    });
  },

  // 检查当前订单
  async checkCurrentOrder() {
    try {
      const res = await app.request({
        url: '/drivers/current-order',
        method: 'GET'
      });

      if (res.data.order) {
        this.setData({
          currentOrder: res.data.order
        });
      }
    } catch (error) {
      console.error('检查当前订单失败:', error);
    }
  },

  // 跳转到当前订单
  goToCurrentOrder() {
    if (this.data.currentOrder) {
      wx.navigateTo({
        url: `/pages/order-detail/order-detail?orderId=${this.data.currentOrder.id}`
      });
    }
  }
});