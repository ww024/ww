// pages/subsidies/subsidies.js
Page({
  data: {
    totalSubsidy: 0,
    monthSubsidy: 0,
    subsidyCount: 0,
    subsidies: []
  },

  onLoad() {
    this.loadSubsidies()
  },

  onShow() {
    this.loadSubsidies()
  },

  loadSubsidies() {
    // 模拟加载补贴数据
    setTimeout(() => {
      this.setData({
        totalSubsidy: 580,
        monthSubsidy: 125,
        subsidyCount: 42,
        subsidies: [
          {
            id: '1',
            type: '返程订单补贴',
            description: '订单XC202401010001返程补贴',
            amount: 2.5,
            time: '2024-01-01 10:30'
          },
          {
            id: '2',
            type: '高峰时段补贴',
            description: '早高峰时段订单补贴',
            amount: 5,
            time: '2024-01-01 08:15'
          },
          {
            id: '3',
            type: '优质司机补贴',
            description: '评分≥4.8补贴奖励',
            amount: 3.75,
            time: '2024-01-01 09:00'
          }
        ]
      })
    }, 500)
  }
})