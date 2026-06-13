// pages/vehicle/vehicle.js
Page({
  data: {
    vehicleInfo: {
      carNo: '京A12345',
      carModel: '大众朗逸',
      carColor: '白色',
      seats: 5,
      status: 'active',
      statusText: '正常',
      driverLicensePhoto: '/assets/images/logo.png',
      vehicleLicensePhoto: '/assets/images/logo.png',
      carPhoto: '/assets/images/logo.png'
    },
    licenseInfo: {
      driverLicense: '123456789012',
      driverLicenseExpiry: '2025-12-31',
      vehicleLicense: '987654321098',
      vehicleLicenseExpiry: '2026-06-30'
    }
  },

  onLoad() {
    this.loadVehicleInfo()
  },

  loadVehicleInfo() {
    // 模拟加载车辆信息
    setTimeout(() => {
      this.setData({
        vehicleInfo: {
          carNo: '京A12345',
          carModel: '大众朗逸',
          carColor: '白色',
          seats: 5,
          status: 'active',
          statusText: '正常',
          driverLicensePhoto: '/assets/images/logo.png',
          vehicleLicensePhoto: '/assets/images/logo.png',
          carPhoto: '/assets/images/logo.png'
        },
        licenseInfo: {
          driverLicense: '123456789012',
          driverLicenseExpiry: '2025-12-31',
          vehicleLicense: '987654321098',
          vehicleLicenseExpiry: '2026-06-30'
        }
      })
    }, 500)
  },

  updateVehicleInfo() {
    wx.showToast({
      title: '更新车辆信息',
      icon: 'none'
    })
  }
})