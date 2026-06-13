// pages/return-orders/return-orders.js
Page({
  data: {
    currentLocation: '',
    returnOrders: []
  },

  onLoad() {
    this.getCurrentLocation()
    this.loadReturnOrders()
  },

  onShow() {
    this.loadReturnOrders()
  },

  getCurrentLocation() {
    wx.getLocation({
      type: 'gcj02',
      success: (res) => {
        // 模拟获取当前位置名称
        this.setData({
          currentLocation: '县城东关村路口'
        })
      },
      fail: () => {
        this.setData({
          currentLocation: '获取位置失败'
        })
      }
    })
  },

  loadReturnOrders() {
    // 模拟加载返程订单
    setTimeout(() => {
      this.setData({
        returnOrders: [
          {
            id: '1',
            orderNo: 'XC202401010003',
            distance: '距离您2.5km',
            startLocation: '县城汽车站',
            endLocation: '东关村路口',
            originalPrice: 25,
            discountPrice: 22.5,
            latitude: 39.908823,
            longitude: 116.397470
          },
          {
            id: '2',
            orderNo: 'XC202401010004',
            distance: '距离您3.2km',
            startLocation: '西街市场',
            endLocation: '南村小学',
            originalPrice: 18,
            discountPrice: 16.2,
            latitude: 39.914889,
            longitude: 116.403874
          }
        ]
      })
    }, 500)
  },

  viewOrderDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/order-detail/order-detail?id=${id}&type=return`
    })
  },

  acceptReturnOrder(e) {
    const id = e.currentTarget.dataset.id
    
    wx.showLoading({
      title: '接单中...',
    })
    
    setTimeout(() => {
      wx.hideLoading()
      
      const returnOrders = this.data.returnOrders.filter(item => item.id !== id)
      this.setData({
        returnOrders
      })
      
      wx.showToast({
        title: '接单成功',
        icon: 'success'
      })
      
      setTimeout(() => {
        wx.navigateTo({
          url: `/pages/order-detail/order-detail?id=${id}`
        })
      }, 1500)
    }, 1000)
  }
})