<template>
  <div class="task-list">
    <div v-if="tasks.length === 0" class="empty-list">
      <EmptyState
        icon="📋"
        title="暂无任务"
        description="当前筛选条件下没有任务，快来添加新任务吧！"
      >
        <button class="add-task-btn" @click="$emit('add-task')">
          ➕ 添加任务
        </button>
      </EmptyState>
    </div>
    <div v-else class="tasks-container">
      <TaskCard
        v-for="task in tasks"
        :key="task.id"
        :task="task"
        @edit="$emit('edit-task', $event)"
        @delete="$emit('delete-task', $event)"
        @toggle-status="$emit('toggle-task-status', $event)"
      />
    </div>
  </div>
</template>

<script setup>
import TaskCard from './TaskCard.vue'
import EmptyState from './EmptyState.vue'

defineProps({
  tasks: {
    type: Array,
    default: () => []
  }
})

defineEmits(['add-task', 'edit-task', 'delete-task', 'toggle-task-status'])
</script>

<style scoped>
.task-list {
  min-height: 200px;
}

.empty-list {
  min-height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.add-task-btn {
  margin-top: 20px;
  padding: 12px 24px;
  background: #3b82f6;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
  display: flex;
  align-items: center;
  gap: 8px;
}

.add-task-btn:hover {
  background: #2563eb;
}

.tasks-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 20px;
}

@media (max-width: 768px) {
  .tasks-container {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}
</style>
