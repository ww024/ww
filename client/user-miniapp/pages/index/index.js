// pages/index/index.js
Page({
  data: {
    longitude: 116.397470, // 默认经度
    latitude: 39.908823,   // 默认纬度
    scale: 15,
    markers: [],
    startLocation: '',
    endLocation: '',
    passengerCount: 1,
    scheduledTime: '',
    remark: '',
    estimatedPrice: 0,
    canOrder: false,
    showTimePicker: false,
    currentTime: new Date().getTime(),
    minTime: new Date().getTime(),
    pickerValue: [0, 0, 0, 0, 0],
    years: [],
    months: [],
    days: [],
    hours: [],
    minutes: []
  },

  onLoad() {
    this.getLocation();
    this.initTimePicker();
  },

  // 初始化时间选择器
  initTimePicker() {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth() + 1;
    const currentDay = now.getDate();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();

    // 生成年份列表（当前年到后3年）
    const years = [];
    for (let i = currentYear; i <= currentYear + 3; i++) {
      years.push(i);
    }

    // 生成月份列表
    const months = [];
    for (let i = 1; i <= 12; i++) {
      months.push(i);
    }

    // 生成日期列表
    const days = [];
    for (let i = 1; i <= 31; i++) {
      days.push(i);
    }

    // 生成小时列表
    const hours = [];
    for (let i = 0; i <= 23; i++) {
      hours.push(i);
    }

    // 生成分钟列表
    const minutes = [];
    for (let i = 0; i <= 59; i++) {
      minutes.push(i);
    }

    this.setData({
      years,
      months,
      days,
      hours,
      minutes,
      pickerValue: [0, currentMonth - 1, currentDay - 1, currentHour, currentMinute]
    });
  },

  // 获取当前位置
  getLocation() {
    wx.getLocation({
      type: 'gcj02',
      success: (res) => {
        this.setData({
          longitude: res.longitude,
          latitude: res.latitude
        });
      },
      fail: () => {
        wx.showModal({
          title: '提示',
          content: '需要获取您的位置信息，请授权',
          success: (res) => {
            if (res.confirm) {
              wx.openSetting();
            }
          }
        });
      }
    });
  },

  // 移动到当前位置
  moveToLocation() {
    const mapContext = wx.createMapContext('map', this);
    mapContext.moveToLocation();
  },

  // 选择起点
  chooseStartLocation() {
    wx.chooseLocation({
      success: (res) => {
        this.setData({
          startLocation: res.name || res.address
        });
        this.checkCanOrder();
      },
      fail: () => {
        wx.showToast({
          title: '选择地址失败',
          icon: 'none'
        });
      }
    });
  },

  // 选择终点
  chooseEndLocation() {
    wx.chooseLocation({
      success: (res) => {
        this.setData({
          endLocation: res.name || res.address
        });
        this.checkCanOrder();
      },
      fail: () => {
        wx.showToast({
          title: '选择地址失败',
          icon: 'none'
        });
      }
    });
  },

  // 检查是否可以下单
  checkCanOrder() {
    const { startLocation, endLocation } = this.data;
    if (startLocation && endLocation) {
      this.setData({
        canOrder: true,
        estimatedPrice: 25 // 模拟价格
      });
    } else {
      this.setData({
        canOrder: false,
        estimatedPrice: 0
      });
    }
  },

  // 减少乘客数量
  decreasePassenger() {
    if (this.data.passengerCount > 1) {
      this.setData({
        passengerCount: this.data.passengerCount - 1
      });
    }
  },

  // 增加乘客数量
  increasePassenger() {
    if (this.data.passengerCount < 4) {
      this.setData({
        passengerCount: this.data.passengerCount + 1
      });
    }
  },

  // 显示时间选择器
  showTimePicker() {
    this.setData({
      showTimePicker: true
    });
  },

  // 隐藏时间选择器
  hideTimePicker() {
    this.setData({
      showTimePicker: false
    });
  },

  // picker值变化
  onPickerChange(e) {
    this.setData({
      pickerValue: e.detail.value
    });
  },

  // 确认时间
  onTimeConfirm() {
    const { pickerValue, years, months, days, hours, minutes } = this.data;
    const year = years[pickerValue[0]];
    const month = months[pickerValue[1]];
    const day = days[pickerValue[2]];
    const hour = hours[pickerValue[3]];
    const minute = minutes[pickerValue[4]];

    const timeStr = `${month}月${day}日 ${hour}:${minute < 10 ? '0' + minute : minute}`;
    this.setData({
      scheduledTime: timeStr,
      showTimePicker: false
    });
  },

  // 格式化时间
  formatTime(date) {
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const hour = date.getHours();
    const minute = date.getMinutes();
    return `${month}月${day}日 ${hour}:${minute < 10 ? '0' + minute : minute}`;
  },

  // 输入备注
  onRemarkInput(e) {
    this.setData({
      remark: e.detail.value
    });
  },

  // 创建订单
  createOrder() {
    if (!this.data.canOrder) {
      wx.showToast({
        title: '请选择起点和终点',
        icon: 'none'
      });
      return;
    }

    wx.showLoading({ title: '下单中...' });

    setTimeout(() => {
      wx.hideLoading();
      wx.showToast({
        title: '下单成功',
        icon: 'success'
      });

      // 跳转到订单详情
      setTimeout(() => {
        wx.redirectTo({
          url: '/pages/order-detail/order-detail?id=1'
        });
      }, 1500);
    }, 1000);
  },

  // 拨打电话叫车
  makePhoneCall() {
    wx.navigateTo({
      url: '/pages/phone-call/phone-call'
    });
  },

  // 地图标记点击
  onMarkerTap(e) {
    console.log('标记点击:', e);
  },

  // 地图区域变化
  onRegionChange(e) {
    if (e.type === 'end') {
      // 可以在这里更新地图中心点
    }
  }
});