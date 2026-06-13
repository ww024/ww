// pages/messages/messages.js
Page({
  data: {
    messages: []
  },

  onLoad() {
    this.loadMessages()
  },

  onShow() {
    this.loadMessages()
  },

  loadMessages() {
    // 模拟加载消息列表
    setTimeout(() => {
      this.setData({
        messages: [
          {
            id: '1',
            type: 'order',
            icon: '📋',
            title: '订单状态更新',
            description: '您已成功接单，请前往乘客上车地点',
            time: '10分钟前',
            unread: true
          },
          {
            id: '2',
            type: 'promotion',
            icon: '🎁',
            title: '补贴奖励通知',
            description: '恭喜您获得返程订单补贴¥2.5',
            time: '1小时前',
            unread: true
          },
          {
            id: '3',
            type: 'system',
            icon: 'ℹ️',
            title: '系统通知',
            description: '乡顺行司机端已更新至v1.0.1版本',
            time: '2小时前',
            unread: false
          },
          {
            id: '4',
            type: 'warning',
            icon: '⚠️',
            title: '评分提醒',
            description: '您的当前评分4.9，继续保持优质服务',
            time: '1天前',
            unread: false
          }
        ]
      })
    }, 500)
  },

  viewMessage(e) {
    const id = e.currentTarget.dataset.id
    const message = this.data.messages.find(item => item.id === id)
    
    // 标记为已读
    const messages = this.data.messages.map(item => {
      if (item.id === id) {
        item.unread = false
      }
      return item
    })
    
    this.setData({
      messages
    })
    
    // 显示消息详情
    wx.showModal({
      title: message.title,
      content: message.description,
      showCancel: false
    })
  },

  clearMessages() {
    wx.showModal({
      title: '确认清空',
      content: '确定要清空所有消息吗？',
      success: (res) => {
        if (res.confirm) {
          this.setData({
            messages: []
          })
          wx.showToast({
            title: '已清空',
            icon: 'success'
          })
        }
      }
    })
  }
})