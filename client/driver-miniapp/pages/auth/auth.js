// pages/auth/auth.js
Page({
  data: {
    authStatus: 'unverified', // unverified, pending, verified
    userInfo: {
      name: '',
      idCard: '',
      authTime: ''
    },
    formData: {
      name: '',
      idCard: ''
    }
  },

  onLoad() {
    this.loadAuthStatus()
  },

  loadAuthStatus() {
    // 模拟加载认证状态
    setTimeout(() => {
      // 模拟已认证状态
      // this.setData({
      //   authStatus: 'verified',
      //   userInfo: {
      //     name: '张师傅',
      //     idCard: '123456789012345678',
      //     authTime: '2024-01-01 10:00'
      //   }
      // })
      
      // 模拟未认证状态
      this.setData({
        authStatus: 'unverified'
      })
    }, 500)
  },

  onNameInput(e) {
    this.setData({
      'formData.name': e.detail.value
    })
  },

  onIdCardInput(e) {
    this.setData({
      'formData.idCard': e.detail.value
    })
  },

  submitAuth() {
    const { name, idCard } = this.data.formData
    
    if (!name) {
      wx.showToast({
        title: '请输入真实姓名',
        icon: 'none'
      })
      return
    }
    
    if (!idCard || idCard.length !== 18) {
      wx.showToast({
        title: '请输入正确的身份证号',
        icon: 'none'
      })
      return
    }
    
    wx.showLoading({
      title: '提交中...',
    })
    
    setTimeout(() => {
      wx.hideLoading()
      
      this.setData({
        authStatus: 'pending'
      })
      
      wx.showToast({
        title: '提交成功',
        icon: 'success'
      })
      
      // 模拟审核完成
      setTimeout(() => {
        this.setData({
          authStatus: 'verified',
          userInfo: {
            name: name,
            idCard: idCard,
            authTime: new Date().toLocaleString()
          }
        })
        
        wx.showToast({
          title: '认证成功',
          icon: 'success'
        })
      }, 3000)
    }, 1000)
  }
})