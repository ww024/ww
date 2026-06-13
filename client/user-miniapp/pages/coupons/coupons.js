// pages/coupons/coupons.js
Page({
  data: {
    activeTab: 'available',
    coupons: []
  },

  onLoad() {
    this.loadCoupons()
  },

  onShow() {
    this.loadCoupons()
  },

  switchTab(e) {
    const tab = e.currentTarget.dataset.tab
    this.setData({
      activeTab: tab
    })
    this.loadCoupons()
  },

  loadCoupons() {
    // 模拟加载优惠券列表
    const allCoupons = [
      {
        id: '1',
        name: '新用户专享券',
        value: 10,
        minAmount: 20,
        description: '新用户首次下单可用',
        startTime: '2024-01-01',
        endTime: '2024-12-31',
        status: 'available'
      },
      {
        id: '2',
        name: '周末出行券',
        value: 5,
        minAmount: 15,
        description: '周末出行优惠',
        startTime: '2024-01-01',
        endTime: '2024-06-30',
        status: 'available'
      },
      {
        id: '3',
        name: '返程优惠券',
        value: 8,
        minAmount: 25,
        description: '返程订单专享',
        startTime: '2024-01-01',
        endTime: '2024-12-31',
        status: 'available'
      },
      {
        id: '4',
        name: '春节出行券',
        value: 15,
        minAmount: 30,
        description: '春节期间可用',
        startTime: '2024-02-01',
        endTime: '2024-02-15',
        status: 'used'
      },
      {
        id: '5',
        name: '元旦特惠券',
        value: 20,
        minAmount: 50,
        description: '元旦期间可用',
        startTime: '2024-01-01',
        endTime: '2024-01-03',
        status: 'expired'
      }
    ]

    let filteredCoupons = allCoupons
    if (this.data.activeTab !== 'all') {
      filteredCoupons = allCoupons.filter(coupon => coupon.status === this.data.activeTab)
    }

    this.setData({
      coupons: filteredCoupons
    })
  },

  useCoupon(e) {
    const id = e.currentTarget.dataset.id
    
    wx.showToast({
      title: '优惠券已选中',
      icon: 'success'
    })
    
    setTimeout(() => {
      wx.navigateTo({
        url: '/pages/index/index'
      })
    }, 1500)
  },

  getCoupon() {
    wx.showLoading({
      title: '领取中...',
    })
    
    setTimeout(() => {
      wx.hideLoading()
      
      const newCoupon = {
        id: Date.now().toString(),
        name: '随机优惠券',
        value: Math.floor(Math.random() * 10) + 5,
        minAmount: Math.floor(Math.random() * 20) + 10,
        description: '随机领取的优惠券',
        startTime: new Date().toISOString().split('T')[0],
        endTime: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        status: 'available'
      }
      
      this.setData({
        coupons: [newCoupon, ...this.data.coupons]
      })
      
      wx.showToast({
        title: '领取成功',
        icon: 'success'
      })
    }, 1000)
  }
})