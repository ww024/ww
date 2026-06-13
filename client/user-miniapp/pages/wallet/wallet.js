// pages/wallet/wallet.js
Page({
  data: {
    balance: 0,
    monthExpense: 0,
    totalExpense: 0,
    couponCount: 0,
    transactions: [],
    showRechargeModal: false,
    rechargeAmount: 100,
    customAmount: ''
  },

  onLoad() {
    this.loadWalletData()
  },

  onShow() {
    this.loadWalletData()
  },

  loadWalletData() {
    // 模拟加载钱包数据
    setTimeout(() => {
      this.setData({
        balance: 158.50,
        monthExpense: 125.00,
        totalExpense: 580.00,
        couponCount: 3,
        transactions: [
          {
            id: '1',
            type: '订单支付',
            description: '县城汽车站 → 东关村路口',
            amount: -25,
            time: '2024-01-01 10:30'
          },
          {
            id: '2',
            type: '充值',
            description: '充值100元，赠送5元',
            amount: 105,
            time: '2024-01-01 09:00'
          },
          {
            id: '3',
            type: '订单支付',
            description: '西街市场 → 南村小学',
            amount: -18,
            time: '2024-01-01 08:15'
          }
        ]
      })
    }, 500)
  },

  recharge() {
    this.setData({
      showRechargeModal: true,
      rechargeAmount: 100,
      customAmount: ''
    })
  },

  hideRechargeModal() {
    this.setData({
      showRechargeModal: false
    })
  },

  selectRechargeAmount(e) {
    const amount = e.currentTarget.dataset.amount
    this.setData({
      rechargeAmount: amount,
      customAmount: ''
    })
  },

  onCustomAmountInput(e) {
    this.setData({
      customAmount: e.detail.value,
      rechargeAmount: 0
    })
  },

  confirmRecharge() {
    const amount = this.data.customAmount || this.data.rechargeAmount
    
    if (!amount || amount <= 0) {
      wx.showToast({
        title: '请选择充值金额',
        icon: 'none'
      })
      return
    }
    
    wx.showLoading({
      title: '充值中...',
    })
    
    setTimeout(() => {
      wx.hideLoading()
      
      // 计算赠送金额
      let bonus = 0
      if (amount === 100) bonus = 5
      else if (amount === 200) bonus = 15
      else if (amount === 500) bonus = 50
      
      const totalAmount = amount + bonus
      
      this.setData({
        balance: this.data.balance + totalAmount,
        showRechargeModal: false,
        transactions: [
          {
            id: Date.now().toString(),
            type: '充值',
            description: `充值${amount}元${bonus > 0 ? `，赠送${bonus}元` : ''}`,
            amount: totalAmount,
            time: new Date().toLocaleString()
          },
          ...this.data.transactions
        ]
      })
      
      wx.showToast({
        title: '充值成功',
        icon: 'success'
      })
    }, 1000)
  },

  withdraw() {
    wx.showModal({
      title: '提现申请',
      content: `可提现金额：¥${this.data.balance}\n确定要提现吗？`,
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
  },

  showFilter() {
    wx.showToast({
      title: '筛选功能',
      icon: 'none'
    })
  }
})