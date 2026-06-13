// pages/profile/profile.js
Page({
  data: {
    userInfo: null
  },

  onLoad() {
    this.loadUserInfo()
  },

  loadUserInfo() {
    // 模拟加载用户信息
    this.setData({
      userInfo: {
        name: '用户昵称',
        phone: '138****8888'
      }
    })
  },

  navigateTo(e) {
    const url = e.currentTarget.dataset.url
    wx.navigateTo({
      url: url
    })
  },

  showAddressList() {
    wx.showToast({
      title: '常用地址',
      icon: 'none'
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
      content: '乡顺行 - 城乡智慧出行服务平台\n版本：v1.0.0\n让城乡出行更便捷、更安全、更透明',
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