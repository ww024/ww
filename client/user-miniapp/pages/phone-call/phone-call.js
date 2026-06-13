// pages/phone-call/phone-call.js
Page({
  data: {
    phoneNumber: '4008888888'
  },

  makePhoneCall() {
    wx.makePhoneCall({
      phoneNumber: this.data.phoneNumber,
      success: () => {
        console.log('拨打成功')
      },
      fail: () => {
        wx.showToast({
          title: '拨打失败',
          icon: 'none'
        })
      }
    })
  }
})