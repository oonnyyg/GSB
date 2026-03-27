<template>
  <div class="app">
    <header class="app-header">
      <h1 class="app-title">📅 任务管理系统</h1>
      <button 
        class="add-task-btn" 
        @click="openAddTaskForm"
      >
        ➕ 添加任务
      </button>
    </header>

    <main class="app-content">
      <!-- 统计区域 -->
      <TaskStats :stats="stats" />

      <!-- 筛选区域 -->
      <TaskFilter
        v-model:searchQuery="searchQuery"
        v-model:filterStatus="filterStatus"
        v-model:filterPriority="filterPriority"
        v-model:filterTags="filterTags"
        v-model:sortBy="sortBy"
        v-model:sortOrder="sortOrder"
        :availableTags="customTags"
      />

      <!-- 任务表单 -->
      <TaskForm
        v-if="showForm"
        :task="editingTask"
        :availableTags="customTags"
        @submit="handleFormSubmit"
        @cancel="closeForm"
      />

      <!-- 任务列表 -->
      <TaskList
        :tasks="filteredTasks"
        @add-task="openAddTaskForm"
        @edit-task="openEditTaskForm"
        @delete-task="openDeleteConfirm"
        @toggle-task-status="toggleTaskStatus"
      />
    </main>

    <!-- 确认对话框 -->
    <ConfirmDialog
      v-model:show="showDeleteConfirm"
      title="确认删除"
      message="确定要删除这个任务吗？此操作不可撤销。"
      icon="🗑️"
      @confirm="handleDeleteConfirm"
    />

    <!-- 操作提示 -->
    <Toast
      v-model:show="showToast"
      :message="toastMessage"
      :type="toastType"
      :duration="3000"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useTaskStore } from './composables/useTaskStore.js'
import TaskStats from './components/TaskStats.vue'
import TaskFilter from './components/TaskFilter.vue'
import TaskList from './components/TaskList.vue'
import TaskForm from './components/TaskForm.vue'
import ConfirmDialog from './components/ConfirmDialog.vue'
import Toast from './components/Toast.vue'

const {
  tasks,
  customTags,
  searchQuery,
  filterStatus,
  filterPriority,
  filterTags,
  sortBy,
  sortOrder,
  filteredTasks,
  stats,
  addTask,
  updateTask,
  deleteTask,
  toggleTaskStatus,
  addTag
} = useTaskStore()

const showForm = ref(false)
const editingTask = ref(null)
const showDeleteConfirm = ref(false)
const taskToDelete = ref(null)
const showToast = ref(false)
const toastMessage = ref('')
const toastType = ref('success')

const openAddTaskForm = () => {
  editingTask.value = null
  showForm.value = true
}

const openEditTaskForm = (task) => {
  editingTask.value = task
  showForm.value = true
}

const closeForm = () => {
  showForm.value = false
  editingTask.value = null
}

const openDeleteConfirm = (task) => {
  taskToDelete.value = task
  showDeleteConfirm.value = true
}

const handleFormSubmit = (formData) => {
  // 添加新标签到自定义标签列表
  formData.tags.forEach(tag => {
    addTag(tag)
  })

  if (editingTask.value) {
    updateTask(editingTask.value.id, formData)
    showToastMessage('任务更新成功', 'success')
  } else {
    addTask(formData)
    showToastMessage('任务创建成功', 'success')
  }
  closeForm()
}

const handleDeleteConfirm = () => {
  if (taskToDelete.value) {
    deleteTask(taskToDelete.value.id)
    showToastMessage('任务删除成功', 'success')
    taskToDelete.value = null
  }
}

const showToastMessage = (message, type = 'success') => {
  toastMessage.value = message
  toastType.value = type
  showToast.value = true
}
</script>

<style scoped>
.app {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  min-height: 100vh;
}

.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
  padding-bottom: 20px;
  border-bottom: 2px solid #e5e7eb;
}

.app-title {
  font-size: 28px;
  font-weight: 700;
  color: #111827;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 12px;
}

.add-task-btn {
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

.app-content {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

@media (max-width: 768px) {
  .app {
    padding: 16px;
  }

  .app-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .add-task-btn {
    width: 100%;
    justify-content: center;
  }
}
</style>
