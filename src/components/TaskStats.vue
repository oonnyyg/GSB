<template>
  <div class="task-stats">
    <div class="stat-card total">
      <div class="stat-icon">📋</div>
      <div class="stat-info">
        <div class="stat-value">{{ stats.total }}</div>
        <div class="stat-label">全部任务</div>
      </div>
    </div>
    <div class="stat-card todo">
      <div class="stat-icon">📝</div>
      <div class="stat-info">
        <div class="stat-value">{{ stats.todo }}</div>
        <div class="stat-label">待办</div>
      </div>
    </div>
    <div class="stat-card in-progress">
      <div class="stat-icon">🔄</div>
      <div class="stat-info">
        <div class="stat-value">{{ stats.inProgress }}</div>
        <div class="stat-label">进行中</div>
      </div>
    </div>
    <div class="stat-card done">
      <div class="stat-icon">✅</div>
      <div class="stat-info">
        <div class="stat-value">{{ stats.done }}</div>
        <div class="stat-label">已完成</div>
      </div>
    </div>
    <div class="stat-card overdue" v-if="stats.overdue > 0">
      <div class="stat-icon">⚠️</div>
      <div class="stat-info">
        <div class="stat-value">{{ stats.overdue }}</div>
        <div class="stat-label">已过期</div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  stats: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.task-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s, box-shadow 0.2s;
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}

.stat-icon {
  font-size: 32px;
}

.stat-info {
  flex: 1;
}

.stat-value {
  font-size: 28px;
  font-weight: 700;
  line-height: 1;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 13px;
  color: #6b7280;
}

.total .stat-value {
  color: #374151;
}

.todo .stat-value {
  color: #6b7280;
}

.in-progress .stat-value {
  color: #3b82f6;
}

.done .stat-value {
  color: #10b981;
}

.overdue .stat-value {
  color: #ef4444;
}

.overdue {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.8;
  }
}

@media (max-width: 768px) {
  .task-stats {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }

  .stat-card {
    padding: 16px;
    flex-direction: column;
    text-align: center;
    gap: 8px;
  }

  .stat-icon {
    font-size: 28px;
  }

  .stat-value {
    font-size: 24px;
  }

  .stat-label {
    font-size: 12px;
  }
}
</style>
