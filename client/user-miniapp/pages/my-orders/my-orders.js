// pages/my-orders/my-orders.js
Page({
  data: {
    activeTab: 'all',
    orders: []
  },

  onLoad() {
    this.loadOrders()
  },

  onShow() {
    this.loadOrders()
  },

  switchTab(e) {
    const tab = e.currentTarget.dataset.tab
    this.setData({
      activeTab: tab
    })
    this.loadOrders()
  },

  loadOrders() {
    // 模拟加载订单列表
    const allOrders = [
      {
        id: '1',
        orderNo: 'XC202401010001',
        status: 'ongoing',
        statusText: '进行中',
        startLocation: '县城汽车站',
        endLocation: '东关村路口',
        price: 25,
        createTime: '2024-01-01 10:00'
      },
      {
        id: '2',
        orderNo: 'XC202401010002',
        status: 'completed',
        statusText: '已完成',
        startLocation: '西街市场',
        endLocation: '南村小学',
        price: 18,
        createTime: '2024-01-01 09:30'
      },
      {
        id: '3',
        orderNo: 'XC202312310001',
        status: 'cancelled',
        statusText: '已取消',
        startLocation: '北环路',
        endLocation: '中心医院',
        price: 30,
        createTime: '2023-12-31 15:20'
      }
    ]

    let filteredOrders = allOrders
    if (this.data.activeTab !== 'all') {
      filteredOrders = allOrders.filter(order => order.status === this.data.activeTab)
    }

    this.setData({
      orders: filteredOrders
    })
  },

  viewOrderDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/order-detail/order-detail?id=${id}`
    })
  }
})