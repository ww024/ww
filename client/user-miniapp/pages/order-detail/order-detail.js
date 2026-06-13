// pages/order-detail/order-detail.js
Page({
  data: {
    orderId: '',
    orderNo: '',
    orderStatus: '等待接单',
    statusDesc: '正在为您匹配司机，请稍候...',
    startLocation: '',
    endLocation: '',
    passengerCount: 1,
    scheduledTime: '',
    price: 0,
    canCancel: true,
    needPay: false,
    driverInfo: null
  },

  onLoad(options) {
    this.setData({
      orderId: options.id || ''
    })
    this.loadOrderDetail()
  },

  loadOrderDetail() {
    // 模拟加载订单详情
    setTimeout(() => {
      this.setData({
        orderNo: 'XC202401010001',
        startLocation: '县城汽车站',
        endLocation: '东关村路口',
        passengerCount: 2,
        scheduledTime: '2024-01-01 10:00',
        price: 25,
        driverInfo: {
          name: '张师傅',
          avatar: '/assets/images/logo.png',
          carModel: '大众朗逸',
          carNo: '京A12345',
          rating: 4.9
        }
      })
    }, 500)
  },

  callDriver() {
    wx.makePhoneCall({
      phoneNumber: '13800138000'
    })
  },

  cancelOrder() {
    wx.showModal({
      title: '提示',
      content: '确定要取消订单吗？',
      success: (res) => {
        if (res.confirm) {
          wx.showLoading({
            title: '取消中...',
          })
          setTimeout(() => {
            wx.hideLoading()
            wx.showToast({
              title: '订单已取消',
              icon: 'success'
            })
            setTimeout(() => {
              wx.navigateBack()
            }, 1500)
          }, 1000)
        }
      }
    })
  },

  payOrder() {
    wx.showLoading({
      title: '支付中...',
    })
    setTimeout(() => {
      wx.hideLoading()
      wx.showToast({
        title: '支付成功',
        icon: 'success'
      })
      this.setData({
        needPay: false,
        orderStatus: '已完成',
        statusDesc: '感谢您的使用'
      })
    }, 1500)
  }
})