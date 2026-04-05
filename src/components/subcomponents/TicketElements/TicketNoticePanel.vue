<template>
  <aside class="notice-panel">
    <h3>购票须知</h3>
    <div class="notice-list">
      <div class="notice-item">
        <div class="notice-title">不支持退换</div>
        <div class="notice-content">
          票品为有价票券，非普通商品，其背后承载的文化服务具有时效性、稀缺性等特征，不支持退换。
        </div>
      </div>

      <div class="notice-item">
        <div class="notice-title">可选座</div>
        <div class="notice-content">
          <p>本项目支持自主选座：</p>
          <ol>
            <li>选择演出时间，并点击"选座购票"进入选座页面</li>
            <li>选座后，在确认订单页支付成功，则选座生效</li>
          </ol>
        </div>
      </div>

      <div class="notice-item">
        <div class="notice-title">快递票</div>
        <div class="notice-content">
          <p>
            纸质票会在开票后快递到您留下的收货地址，需您承担邮寄费用。发货前支持修改一次收货地址。
          </p>
          注：距开演时间仅3天时，不再寄送快递票，支持在指定取票地点取票（具体以下单后票夹信息为准）
        </div>
      </div>

      <div class="notice-item">
        <div class="notice-title">电子发票</div>
        <div class="notice-content">
          <p>发票开具方：北京文乐知春文化发展有限公司</p>
          <p>
            本项目支持开具电子发票。需要在演出开始前在订单详情页提交发票申请，一般演出结束后1个月左右开具并发送至您的邮箱。
          </p>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup>
// 不再需要qrCode属性
</script>

<style scoped>
.notice-panel {
  width: 320px;
  padding: 24px 20px;
  border: 1px solid #e8e8e8;
  border-radius: 12px;
  background: #f9f9f9;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.notice-panel h3 {
  margin: 0 0 24px 0;
  padding-bottom: 12px;
  border-bottom: 1px solid #f0f0f0;
  color: #333;
  font-size: 18px;
  font-weight: 600;
}

.notice-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.notice-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.notice-title {
  color: #333;
  font-weight: 600;
  font-size: 15px;
  position: relative;
  padding-left: 16px;
}

.notice-title::before {
  content: '◎';
  position: absolute;
  left: 0;
  color: #ff1268;
}

.notice-content {
  color: #666;
  font-size: 14px;
  line-height: 1.6;
  padding-left: 16px;
}

.notice-content p {
  margin: 0 0 8px 0;
}

.notice-content p:last-child {
  margin-bottom: 0;
}

.notice-content ol {
  margin: 8px 0;
  padding-left: 20px;
}

.notice-content li {
  margin-bottom: 4px;
}

@media (max-width: 768px) {
  .notice-panel {
    width: 100%;
    padding: 20px 16px;
  }

  .notice-list {
    gap: 18px;
  }
}
</style>
