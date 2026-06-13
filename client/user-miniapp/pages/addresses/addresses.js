// pages/addresses/addresses.js
Page({
  data: {
    addresses: [],
    showModal: false,
    modalTitle: '添加常用地址',
    formData: {
      id: '',
      name: '',
      address: '',
      latitude: 0,
      longitude: 0,
      tag: 'other',
      tagText: '其他'
    }
  },

  onLoad() {
    this.loadAddresses()
  },

  onShow() {
    this.loadAddresses()
  },

  loadAddresses() {
    // 模拟加载地址列表
    setTimeout(() => {
      this.setData({
        addresses: [
          {
            id: '1',
            name: '家',
            address: '县城东关村123号',
            latitude: 39.908823,
            longitude: 116.397470,
            tag: 'home',
            tagText: '家'
          },
          {
            id: '2',
            name: '公司',
            address: '县城中心广场写字楼5楼',
            latitude: 39.914889,
            longitude: 116.403874,
            tag: 'company',
            tagText: '公司'
          }
        ]
      })
    }, 500)
  },

  selectAddress(e) {
    const id = e.currentTarget.dataset.id
    const address = this.data.addresses.find(item => item.id === id)
    
    // 返回上一页并传递地址信息
    const pages = getCurrentPages()
    const prevPage = pages[pages.length - 2]
    if (prevPage) {
      prevPage.setData({
        selectedAddress: address
      })
      wx.navigateBack()
    }
  },

  addAddress() {
    this.setData({
      showModal: true,
      modalTitle: '添加常用地址',
      formData: {
        id: '',
        name: '',
        address: '',
        latitude: 0,
        longitude: 0,
        tag: 'other',
        tagText: '其他'
      }
    })
  },

  editAddress(e) {
    const id = e.currentTarget.dataset.id
    const address = this.data.addresses.find(item => item.id === id)
    
    this.setData({
      showModal: true,
      modalTitle: '编辑常用地址',
      formData: address
    })
  },

  deleteAddress(e) {
    const id = e.currentTarget.dataset.id
    
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这个常用地址吗？',
      success: (res) => {
        if (res.confirm) {
          const addresses = this.data.addresses.filter(item => item.id !== id)
          this.setData({
            addresses
          })
          wx.showToast({
            title: '删除成功',
            icon: 'success'
          })
        }
      }
    })
  },

  hideModal() {
    this.setData({
      showModal: false
    })
  },

  onNameInput(e) {
    this.setData({
      'formData.name': e.detail.value
    })
  },

  chooseLocation() {
    wx.chooseLocation({
      success: (res) => {
        this.setData({
          'formData.address': res.name || res.address,
          'formData.latitude': res.latitude,
          'formData.longitude': res.longitude
        })
      },
      fail: () => {
        wx.showToast({
          title: '选择地址失败',
          icon: 'none'
        })
      }
    })
  },

  selectTag(e) {
    const tag = e.currentTarget.dataset.tag
    const tagMap = {
      'home': '家',
      'company': '公司',
      'school': '学校',
      'other': '其他'
    }
    
    this.setData({
      'formData.tag': tag,
      'formData.tagText': tagMap[tag]
    })
  },

  saveAddress() {
    const { formData, addresses } = this.data
    
    if (!formData.name) {
      wx.showToast({
        title: '请输入地址名称',
        icon: 'none'
      })
      return
    }
    
    if (!formData.address) {
      wx.showToast({
        title: '请选择详细地址',
        icon: 'none'
      })
      return
    }
    
    wx.showLoading({
      title: '保存中...',
    })
    
    setTimeout(() => {
      wx.hideLoading()
      
      if (formData.id) {
        // 编辑模式
        const index = addresses.findIndex(item => item.id === formData.id)
        addresses[index] = formData
      } else {
        // 新增模式
        formData.id = Date.now().toString()
        addresses.push(formData)
      }
      
      this.setData({
        addresses,
        showModal: false
      })
      
      wx.showToast({
        title: '保存成功',
        icon: 'success'
      })
    }, 500)
  }
})