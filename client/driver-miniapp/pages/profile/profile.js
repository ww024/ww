// pages/profile/profile.js
Page({
  data: {
    driverInfo: {
      name: '张师傅',
      phone: '138****8888',
      rating: 4.9,
      orderCount: 128
    }
  },

  onLoad() {
    this.loadDriverInfo()
  },

  loadDriverInfo() {
    // 模拟加载司机信息
    this.setData({
      driverInfo: {
        name: '张师傅',
        phone: '138****8888',
        rating: 4.9,
        orderCount: 128
      }
    })
  },

  navigateTo(e) {
    const url = e.currentTarget.dataset.url
    wx.navigateTo({
      url: url
    })
  },

  showFeedback() {
    wx.showToast({
      title: '意见反馈',
      icon: 'none'
    })
  },

  showAbout() {
    wx.showModal({
      title: '关于乡顺行',
      content: '乡顺行司机端 - 城乡智慧出行服务平台\n版本：v1.0.0\n让城乡出行更便捷、更安全、更透明',
      showCancel: false
    })
  },

  showSettings() {
    wx.showToast({
      title: '设置',
      icon: 'none'
    })
  }
})