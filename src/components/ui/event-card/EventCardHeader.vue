<template>
  <div class="event-header">
    <h3 class="event-title">{{ title }}</h3>
    <router-link :to="computedViewAllLink" class="view-all">
      {{ viewAllText }}
    </router-link>
  </div>
</template>

<script setup>
import { defineProps, computed } from 'vue'

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  viewAllLink: {
    type: String,
    default: null,
  },
  viewAllText: {
    type: String,
    default: '查看全部',
  },
  category: {
    type: String,
    default: null,
  },
})

// 根据标题或category生成对应的路由链接
const computedViewAllLink = computed(() => {
  // 如果传入了自定义的viewAllLink，则优先使用
  if (props.viewAllLink) {
    return props.viewAllLink
  }

  // 如果传入了category，根据category生成链接
  if (props.category) {
    const categoryMap = {
      concert: '/category/concert',
      music: '/category/music',
      drama: '/category/theater',
    }

    return categoryMap[props.category]
  }
})
</script>

<style scoped>
.event-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.event-title {
  font-size: 1.4em;
  font-weight: bold;
  color: #333;
  margin: 0;
}

.view-all {
  color: #e60012;
  text-decoration: none;
  font-size: 0.95em;
  font-weight: 500;
  transition: color 0.2s;
}

.view-all:hover {
  text-decoration: underline;
  color: #c4000f;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .event-title {
    font-size: 1.2em;
  }

  .view-all {
    font-size: 0.9em;
  }
}
</style>
