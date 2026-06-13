// pages/order/order.js
Page({
  data: {
    startLocation: '',
    endLocation: '',
    passengerCount: 1,
    scheduledTime: '',
    remark: '',
    estimatedPrice: 0
  },

  onLoad(options) {
    // 从上一页传递的参数
    this.setData({
      startLocation: options.start || '',
      endLocation: options.end || '',
      passengerCount: parseInt(options.passengers) || 1,
      scheduledTime: options.time || '',
      remark: options.remark || '',
      estimatedPrice: parseFloat(options.price) || 0
    })
  },

  confirmOrder() {
    // 确认下单
    wx.showLoading({
      title: '下单中...',
    })

    setTimeout(() => {
      wx.hideLoading()
      wx.showToast({
        title: '下单成功',
        icon: 'success',
        duration: 2000
      })
      
      setTimeout(() => {
        wx.redirectTo({
          url: '/pages/my-orders/my-orders'
        })
      }, 2000)
    }, 1500)
  }
})