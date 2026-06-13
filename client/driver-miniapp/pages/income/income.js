// pages/income/income.js
Page({
  data: {
    totalIncome: 0,
    todayIncome: 0,
    weekIncome: 0,
    orderCount: 0,
    incomeList: []
  },

  onLoad() {
    this.loadIncomeData()
  },

  onShow() {
    this.loadIncomeData()
  },

  loadIncomeData() {
    // 模拟加载收入数据
    setTimeout(() => {
      this.setData({
        totalIncome: 3580,
        todayIncome: 180,
        weekIncome: 1250,
        orderCount: 42,
        incomeList: [
          {
            id: '1',
            date: '2024-01-01 10:30',
            description: '县城汽车站 → 东关村路口',
            amount: 25,
            type: 'income'
          },
          {
            id: '2',
            date: '2024-01-01 09:15',
            description: '西街市场 → 南村小学',
            amount: 18,
            type: 'income'
          },
          {
            id: '3',
            date: '2024-01-01 08:00',
            description: '平台补贴',
            amount: 10,
            type: 'income'
          }
        ]
      })
    }, 500)
  },

  showFilter() {
    wx.showToast({
      title: '筛选功能',
      icon: 'none'
    })
  },

  withdraw() {
    wx.showModal({
      title: '提现申请',
      content: `可提现金额：¥${this.data.totalIncome}\n确定要提现吗？`,
      success: (res) => {
        if (res.confirm) {
          wx.showLoading({
            title: '提现中...',
          })
          setTimeout(() => {
            wx.hideLoading()
            wx.showToast({
              title: '提现申请已提交',
              icon: 'success'
            })
          }, 1500)
        }
      }
    })
  }
})