// app.js
App({
  onLaunch() {
    // 小程序启动时执行
    console.log('乡顺行司机端小程序启动');

    // 检查更新
    this.checkUpdate();
  },

  onShow() {
    // 小程序显示时执行
  },

  onHide() {
    // 小程序隐藏时执行
  },

  // 检查小程序更新
  checkUpdate() {
    if (wx.canIUse('getUpdateManager')) {
      const updateManager = wx.getUpdateManager();
      
      updateManager.onCheckForUpdate((res) => {
        if (res.hasUpdate) {
          console.log('有新版本可用');
        }
      });

      updateManager.onUpdateReady(() => {
        wx.showModal({
          title: '更新提示',
          content: '新版本已经准备好，是否重启应用？',
          success: (res) => {
            if (res.confirm) {
              updateManager.applyUpdate();
            }
          }
        });
      });

      updateManager.onUpdateFailed(() => {
        wx.showToast({
          title: '新版本下载失败',
          icon: 'none'
        });
      });
    }
  },

  globalData: {
    driverInfo: null,
    isOnline: false,
    systemInfo: null
  }
});