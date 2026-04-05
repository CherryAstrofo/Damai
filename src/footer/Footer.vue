<template>
  <footer class="footer">
    <div class="footer-content">
      <div class="footer-links">
        <a href="#" class="footer-link">关于大麦</a>
        <span class="divider">|</span>
        <a href="#" class="footer-link">协议及隐私权政策</a>
        <span class="divider">|</span>
        <a href="#" class="footer-link">廉正举报</a>
        <span class="divider">|</span>
        <a href="#" class="footer-link">联系合作</a>
        <span class="divider">|</span>
        <a href="#" class="footer-link">招聘信息</a>
        <span class="divider">|</span>
        <a href="#" class="footer-link">防骗提醒</a>
        <span class="divider">|</span>
        <a href="#" class="footer-link">商户入驻</a>
      </div>

      <div class="customer-service">
        <span class="service-text">在线客服</span>
      </div>

      <div class="certifications">
        <div class="cert-row">
          <a href="#" class="cert-link">浙ICP备031057号</a>
          <span class="divider">|</span>
          <a href="#" class="cert-link">浙ICP备11043864号</a>
          <span class="divider">|</span>
          <a href="#" class="cert-link">京公网安备11010520237341号</a>
          <span class="divider">|</span>
          <a href="#" class="cert-link">广播电视节目制作经营许可证(京字第02253号)</a>
        </div>
        <div class="cert-row">
          <a href="#" class="cert-link">网络文化经营许可证 京网文[2023]1649-0548</a>
          <span class="divider">|</span>
          <a href="#" class="cert-link">营业性演出许可证京市演587号</a>
          <span class="divider">|</span>
          <a href="#" class="cert-link">票务经营许可证 浙演字[2025]70号</a>
        </div>
      </div>

      <div class="company-info">
        <p>北京大麦文化传媒发展有限公司 版权所有:大麦网Copyright 2003-2025 All Rights Reserved</p>
      </div>

      <div class="contact-info">
        <div class="contact-row">
          <span class="contact-label">举报邮箱：</span>
          <a href="mailto:damil_touxi@member.alibaba.com" class="contact-link">
            damil_touxi@member.alibaba.com
          </a>
          <span class="contact-text">浙江省杭州市余杭区文一西路969号</span>
        </div>
        <div class="contact-row">
          <span class="contact-label">违法不良信息举报电话：</span>
          <a href="tel:020-62106294" class="contact-link">020-62106294</a>
        </div>
      </div>

      <div class="app-download">
        <button class="download-btn">
          <span class="btn-text">APP下载</span>
        </button>
      </div>
    </div>
  </footer>
</template>

<script setup>
// 这里可以添加响应式数据和逻辑
</script>

<style scoped>
.footer {
  background: #f8f8f8;
  border-top: 1px solid #eee;
  padding: 30px 0;
  margin-top: 50px;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
}

.footer-link {
  color: #666;
  text-decoration: none;
  font-size: 14px;
  white-space: nowrap;
}

.footer-link:hover {
  color: #ff1268;
}

.divider {
  color: #ddd;
}

.customer-service {
  text-align: center;
  margin-bottom: 25px;
}

.service-text {
  color: #ff1268;
  font-size: 16px;
  font-weight: bold;
  padding: 5px 15px;
  border: 1px solid #ff1268;
  border-radius: 4px;
  cursor: pointer;
}

.service-text:hover {
  background: #ff1268;
  color: white;
}

.certifications {
  margin-bottom: 20px;
  text-align: center;
}

.cert-row {
  margin-bottom: 10px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 10px;
}

.cert-link {
  color: #999;
  text-decoration: none;
  font-size: 12px;
  white-space: nowrap;
}

.cert-link:hover {
  color: #666;
  text-decoration: underline;
}

.company-info {
  text-align: center;
  margin-bottom: 20px;
  color: #999;
  font-size: 12px;
}

.company-info p {
  margin: 0;
}

.contact-info {
  text-align: center;
  margin-bottom: 25px;
  color: #999;
  font-size: 12px;
}

.contact-row {
  margin-bottom: 8px;
}

.contact-label {
  color: #666;
}

.contact-link {
  color: #999;
  text-decoration: none;
}

.contact-link:hover {
  color: #ff1268;
  text-decoration: underline;
}

.contact-text {
  margin-left: 20px;
}

.app-download {
  text-align: center;
}

.download-btn {
  background: #ff1268;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 10px 25px;
  font-size: 16px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: background 0.3s;
}

.download-btn:hover {
  background: #e01058;
}

.btn-icon {
  font-size: 20px;
}
</style>
