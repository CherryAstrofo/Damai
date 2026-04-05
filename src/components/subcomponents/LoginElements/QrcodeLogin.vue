<template>
  <div class="tab-content">
    <div class="qrcode-tips">
      <p class="upgrade-tip">请升级至大麦最新版本</p>
      <p class="scan-tip">打开大麦手机客户端</p>
      <p class="scan-tip">扫一扫登录</p>
    </div>
    <div class="qrcode-container">
      <div class="qrcode-placeholder">
        <p class="qrcode-text">二维码区域</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tab-content {
  min-height: 300px;
}

.qrcode-tips {
  text-align: center;
  margin-bottom: 30px;
}

.upgrade-tip {
  color: #ff1268;
  font-size: 18px;
  margin-bottom: 15px;
  font-weight: 500;
}

.scan-tip {
  color: #666;
  margin: 5px 0;
  font-size: 14px;
}

.qrcode-container {
  display: flex;
  justify-content: center;
}

.qrcode-placeholder {
  width: 180px;
  height: 180px;
  background: #f8f8f8;
  border: 2px dashed #e0e0e0;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.qrcode-icon {
  opacity: 0.5;
}

.qrcode-text {
  color: #999;
  font-size: 14px;
}
</style>
