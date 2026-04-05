<template>
  <div class="right">
    <!-- 登录按钮 -->
    <div class="action login-action">
      <HoverableDropdown>
        <template #button>
          <RouterLink to="/login" class="action-link">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="#ff1268"
              class="icon icon-tabler icons-tabler-filled icon-tabler-user"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M12 2a5 5 0 1 1 -5 5l.005 -.217a5 5 0 0 1 4.995 -4.783z" />
              <path
                d="M14 14a5 5 0 0 1 5 5v1a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-1a5 5 0 0 1 5 -5h4z"
              />
            </svg>
            <span>{{ isLoggedIn ? userInfo?.name || '用户' : '登录' }}</span>
          </RouterLink>
        </template>
      </HoverableDropdown>
    </div>

    <!-- 下载按钮 -->
    <a class="action" @click="handleDownload">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#ff1268"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="icon icon-tabler icons-tabler-outline icon-tabler-download"
      >
        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
        <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" />
        <path d="M7 11l5 5l5 -5" />
        <path d="M12 4l0 12" />
      </svg>
      <span>下载</span>
    </a>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import HoverableDropdown from '@/components/ui/dropdown/HoverableDropdown.vue'

const props = defineProps({
  userInfo: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['login', 'logout', 'download'])

const isLoggedIn = ref(false)

const handleDownload = () => {
  emit('download')
}
</script>

<style scoped>
.right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.action {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #333;
  cursor: pointer;
  font-size: 14px;
  text-decoration: none;
  transition: color 0.3s ease;
}

.action:hover {
  color: #ff4081;
}

.action-link {
  display: flex;
  align-items: center;
  gap: 4px;
  color: inherit;
  text-decoration: none;
}

/* 确保所有图标大小一致 */
.action svg {
  width: 18px;
  height: 18px;
}
</style>
