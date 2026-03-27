<template>
  <div class="task-card" :class="{ 'completed': task.status === 'done' }">
    <div class="task-header">
      <div class="task-status" :style="{ backgroundColor: statusColor }">
        {{ statusLabel }}
      </div>
      <div class="task-actions">
        <button class="action-btn" @click="$emit('edit', task)" title="编辑">
          ✏️
        </button>
        <button class="action-btn" @click="$emit('delete', task)" title="删除">
          🗑️
        </button>
      </div>
    </div>

    <div class="task-content">
      <h3 class="task-title">{{ task.title }}</h3>
      <p class="task-description" v-if="task.description">{{ task.description }}</p>
    </div>

    <div class="task-meta">
      <div class="task-priority" :style="{ backgroundColor: priorityColor }">
        {{ priorityLabel }}
      </div>
      <div class="task-due-date" v-if="task.dueDate">
        <span class="due-date-icon">📅</span>
        <span :class="{ 'overdue': isOverdue }">
          {{ formatDate(task.dueDate) }}
        </span>
      </div>
    </div>

    <div class="task-tags" v-if="task.tags && task.tags.length > 0">
      <span v-for="tag in task.tags" :key="tag" class="task-tag">
        {{ tag }}
      </span>
    </div>

    <div class="task-footer">
      <button class="status-toggle-btn" @click="$emit('toggle-status', task.id)">
        {{ statusToggleText }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { STATUS_LABELS, PRIORITY_LABELS, STATUS_COLORS, PRIORITY_COLORS, TASK_STATUS } from '../constants.js'

const props = defineProps({
  task: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['edit', 'delete', 'toggle-status'])

const statusLabel = computed(() => {
  return STATUS_LABELS[props.task.status] || props.task.status
})

const statusColor = computed(() => {
  return STATUS_COLORS[props.task.status] || '#6b7280'
})

const priorityLabel = computed(() => {
  return PRIORITY_LABELS[props.task.priority] || props.task.priority
})

const priorityColor = computed(() => {
  return PRIORITY_COLORS[props.task.priority] || '#6b7280'
})

const isOverdue = computed(() => {
  if (!props.task.dueDate || props.task.status === TASK_STATUS.DONE) return false
  return new Date(props.task.dueDate) < new Date()
})

const statusToggleText = computed(() => {
  switch (props.task.status) {
    case TASK_STATUS.TODO:
      return '开始执行'
    case TASK_STATUS.IN_PROGRESS:
      return '标记完成'
    case TASK_STATUS.DONE:
      return '重新开始'
    default:
      return '切换状态'
  }
})

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  })
}
</script>

<style scoped>
.task-card {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s, box-shadow 0.2s;
  border-left: 4px solid #e5e7eb;
}

.task-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}

.task-card.completed {
  opacity: 0.7;
  background: #f9fafb;
  border-left-color: #10b981;
}

.task-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
}

.task-status {
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  color: #fff;
  text-transform: capitalize;
}

.task-actions {
  display: flex;
  gap: 8px;
}

.action-btn {
  background: none;
  border: none;
  font-size: 16px;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  transition: background 0.2s;
}

.action-btn:hover {
  background: #f3f4f6;
}

.task-content {
  margin-bottom: 16px;
}

.task-title {
  font-size: 16px;
  font-weight: 600;
  color: #111827;
  margin: 0 0 8px 0;
  line-height: 1.4;
}

.task-description {
  font-size: 14px;
  color: #6b7280;
  margin: 0;
  line-height: 1.5;
}

.task-meta {
  display: flex;
  gap: 12px;
  align-items: center;
  margin-bottom: 12px;
  flex-wrap: wrap;
}

.task-priority {
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  color: #fff;
}

.task-due-date {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: #6b7280;
}

.due-date-icon {
  font-size: 14px;
}

.overdue {
  color: #ef4444;
  font-weight: 500;
}

.task-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}

.task-tag {
  padding: 4px 12px;
  background: #f3f4f6;
  border-radius: 12px;
  font-size: 12px;
  color: #374151;
}

.task-footer {
  border-top: 1px solid #e5e7eb;
  padding-top: 16px;
}

.status-toggle-btn {
  width: 100%;
  padding: 10px 16px;
  background: #3b82f6;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}

.status-toggle-btn:hover {
  background: #2563eb;
}

.task-card.completed .status-toggle-btn {
  background: #6b7280;
}

.task-card.completed .status-toggle-btn:hover {
  background: #4b5563;
}

@media (max-width: 768px) {
  .task-card {
    padding: 16px;
  }

  .task-meta {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
}
</style>
