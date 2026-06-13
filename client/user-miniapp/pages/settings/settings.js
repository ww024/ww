// pages/settings/settings.js
Page({
  data: {
    notificationEnabled: true,
    locationEnabled: true,
    cacheSize: '12.5MB'
  },

  onLoad() {
    this.loadSettings()
  },

  loadSettings() {
    // 模拟加载设置
    this.setData({
      notificationEnabled: true,
      locationEnabled: true,
      cacheSize: '12.5MB'
    })
  },

  toggleNotification() {
    // 点击整个item时触发switch
  },

  onNotificationChange(e) {
    this.setData({
      notificationEnabled: e.detail.value
    })
    
    wx.showToast({
      title: e.detail.value ? '已开启通知' : '已关闭通知',
      icon: 'none'
    })
  },

  toggleLocation() {
    // 点击整个item时触发switch
  },

  onLocationChange(e) {
    this.setData({
      locationEnabled: e.detail.value
    })
    
    if (!e.detail.value) {
      wx.showModal({
        title: '提示',
        content: '关闭位置服务将无法使用叫车功能，确定要关闭吗？',
        success: (res) => {
          if (res.confirm) {
            wx.showToast({
              title: '已关闭位置服务',
              icon: 'none'
            })
          } else {
            this.setData({
              locationEnabled: true
            })
          }
        }
      })
    } else {
      wx.showToast({
        title: '已开启位置服务',
        icon: 'none'
      })
    }
  },

  clearCache() {
    wx.showModal({
      title: '确认清除',
      content: '确定要清除缓存吗？',
      success: (res) => {
        if (res.confirm) {
          wx.showLoading({
            title: '清除中...',
          })
          
          setTimeout(() => {
            wx.hideLoading()
            this.setData({
              cacheSize: '0MB'
            })
            wx.showToast({
              title: '缓存已清除',
              icon: 'success'
            })
          }, 1000)
        }
      }
    })
  },

  showAbout() {
    wx.showModal({
      title: '关于乡顺行',
      content: '乡顺行 - 城乡智慧出行服务平台\n版本：v1.0.0\n让城乡出行更便捷、更安全、更透明',
      showCancel: false
    })
  },

  showPrivacy() {
    wx.showModal({
      title: '隐私政策',
      content: '我们重视您的隐私保护，详细信息请查看完整隐私政策文档',
      showCancel: false
    })
  },

  showTerms() {
    wx.showModal({
      title: '用户协议',
      content: '使用乡顺行服务前，请仔细阅读用户协议',
      showCancel: false
    })
  },

  checkUpdate() {
    wx.showLoading({
      title: '检查中...',
    })
    
    setTimeout(() => {
      wx.hideLoading()
      wx.showModal({
        title: '版本更新',
        content: '当前已是最新版本 v1.0.0',
        showCancel: false
      })
    }, 1000)
  },

  logout() {
    wx.showModal({
      title: '确认退出',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          wx.showLoading({
            title: '退出中...',
          })
          
          setTimeout(() => {
            wx.hideLoading()
            wx.showToast({
              title: '已退出登录',
              icon: 'success'
            })
            
            setTimeout(() => {
              wx.reLaunch({
                url: '/pages/index/index'
              })
            }, 1500)
          }, 500)
        }
      }
    })
  }
})