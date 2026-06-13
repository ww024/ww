// pages/order-detail/order-detail.js
Page({
  data: {
    orderId: '',
    orderNo: '',
    orderStatus: '已接单',
    statusDesc: '请前往乘客上车地点',
    passengerName: '乘客',
    passengerPhone: '138****8888',
    startLocation: '',
    endLocation: '',
    passengerCount: 1,
    scheduledTime: '',
    price: 0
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
        passengerName: '张先生',
        passengerPhone: '13800138000',
        startLocation: '县城汽车站',
        endLocation: '东关村路口',
        passengerCount: 2,
        scheduledTime: '2024-01-01 10:00',
        price: 25
      })
    }, 500)
  },

  callPassenger() {
    wx.makePhoneCall({
      phoneNumber: this.data.passengerPhone
    })
  },

  navigateToDestination() {
    wx.openLocation({
      latitude: 39.908823,
      longitude: 116.397470,
      name: this.data.startLocation,
      address: this.data.startLocation
    })
  },

  startTrip() {
    wx.showLoading({
      title: '开始行程...',
    })
    setTimeout(() => {
      wx.hideLoading()
      wx.showToast({
        title: '行程已开始',
        icon: 'success'
      })
      this.setData({
        orderStatus: '行程中',
        statusDesc: '请安全驾驶至目的地'
      })
    }, 1000)
  },

  completeTrip() {
    wx.showLoading({
      title: '完成行程...',
    })
    setTimeout(() => {
      wx.hideLoading()
      wx.showToast({
        title: '行程已完成',
        icon: 'success'
      })
      this.setData({
        orderStatus: '已完成',
        statusDesc: '感谢您的服务'
      })
      setTimeout(() => {
        wx.navigateBack()
      }, 1500)
    }, 1000)
  }
})