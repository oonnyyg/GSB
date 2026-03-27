<template>
  <div class="task-form">
    <h3 class="form-title">{{ isEditing ? '编辑任务' : '添加任务' }}</h3>
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="title" class="form-label">任务标题 *</label>
        <input
          type="text"
          id="title"
          v-model="formData.title"
          class="form-input"
          placeholder="请输入任务标题"
          :class="{ 'error': errors.title }"
        />
        <p v-if="errors.title" class="error-message">{{ errors.title }}</p>
      </div>

      <div class="form-group">
        <label for="description" class="form-label">任务描述</label>
        <textarea
          id="description"
          v-model="formData.description"
          class="form-textarea"
          placeholder="请输入任务描述"
          rows="3"
        ></textarea>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label for="status" class="form-label">状态</label>
          <select id="status" v-model="formData.status" class="form-select">
            <option value="todo">待办</option>
            <option value="in_progress">进行中</option>
            <option value="done">已完成</option>
          </select>
        </div>

        <div class="form-group">
          <label for="priority" class="form-label">优先级</label>
          <select id="priority" v-model="formData.priority" class="form-select">
            <option value="high">高</option>
            <option value="medium">中</option>
            <option value="low">低</option>
          </select>
        </div>

        <div class="form-group">
          <label for="dueDate" class="form-label">截止日期</label>
          <input
            type="date"
            id="dueDate"
            v-model="formData.dueDate"
            class="form-input"
          />
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">标签</label>
        <div class="tags-input-container">
          <div class="tags-list">
            <span
              v-for="tag in formData.tags"
              :key="tag"
              class="tag-item"
            >
              {{ tag }}
              <button
                type="button"
                class="tag-remove"
                @click="removeTag(tag)"
              >
                ×
              </button>
            </span>
          </div>
          <div class="tag-input-wrapper">
            <input
              type="text"
              v-model="newTag"
              class="tag-input"
              placeholder="输入标签后按回车添加"
              @keydown.enter.prevent="addTag"
            />
          </div>
        </div>
        <div class="available-tags" v-if="availableTags.length > 0">
          <span class="available-tags-label">推荐标签：</span>
          <button
            v-for="tag in availableTags"
            :key="tag"
            type="button"
            class="available-tag-btn"
            @click="addTagFromAvailable(tag)"
          >
            {{ tag }}
          </button>
        </div>
      </div>

      <div class="form-actions">
        <button type="button" class="btn btn-secondary" @click="$emit('cancel')">
          取消
        </button>
        <button type="submit" class="btn btn-primary">
          {{ isEditing ? '更新任务' : '创建任务' }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'

const props = defineProps({
  task: {
    type: Object,
    default: null
  },
  availableTags: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['submit', 'cancel'])

const isEditing = computed(() => !!props.task)

const formData = reactive({
  title: '',
  description: '',
  status: 'todo',
  priority: 'medium',
  dueDate: '',
  tags: []
})

const newTag = ref('')
const errors = reactive({})

watch(() => props.task, (newTask) => {
  if (newTask) {
    formData.title = newTask.title || ''
    formData.description = newTask.description || ''
    formData.status = newTask.status || 'todo'
    formData.priority = newTask.priority || 'medium'
    formData.dueDate = newTask.dueDate || ''
    formData.tags = [...(newTask.tags || [])]
  } else {
    resetForm()
  }
}, { immediate: true })

const resetForm = () => {
  formData.title = ''
  formData.description = ''
  formData.status = 'todo'
  formData.priority = 'medium'
  formData.dueDate = ''
  formData.tags = []
  newTag.value = ''
  Object.keys(errors).forEach(key => delete errors[key])
}

const validateForm = () => {
  let isValid = true
  
  if (!formData.title.trim()) {
    errors.title = '任务标题不能为空'
    isValid = false
  } else {
    delete errors.title
  }

  return isValid
}

const handleSubmit = () => {
  if (validateForm()) {
    emit('submit', { ...formData })
  }
}

const addTag = () => {
  const tag = newTag.value.trim()
  if (tag && !formData.tags.includes(tag)) {
    formData.tags.push(tag)
    newTag.value = ''
  }
}

const removeTag = (tag) => {
  const index = formData.tags.indexOf(tag)
  if (index !== -1) {
    formData.tags.splice(index, 1)
  }
}

const addTagFromAvailable = (tag) => {
  if (!formData.tags.includes(tag)) {
    formData.tags.push(tag)
  }
}
</script>

<style scoped>
.task-form {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.form-title {
  font-size: 18px;
  font-weight: 600;
  color: #111827;
  margin: 0 0 20px 0;
}

.form-group {
  margin-bottom: 16px;
}

.form-label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 6px;
}

.form-input,
.form-select,
.form-textarea {
  width: 100%;
  padding: 10px 12px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
  transition: border-color 0.2s;
}

.form-input:focus,
.form-select:focus,
.form-textarea:focus {
  outline: none;
  border-color: #3b82f6;
}

.form-input.error,
.form-select.error,
.form-textarea.error {
  border-color: #ef4444;
}

.form-textarea {
  resize: vertical;
  min-height: 80px;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 16px;
}

.tags-input-container {
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  padding: 12px;
  min-height: 60px;
  transition: border-color 0.2s;
}

.tags-input-container:focus-within {
  border-color: #3b82f6;
}

.tags-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 8px;
}

.tag-item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  background: #e0e7ff;
  color: #3730a3;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.tag-remove {
  background: none;
  border: none;
  font-size: 16px;
  cursor: pointer;
  color: #3730a3;
  padding: 0;
  width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.tag-input {
  border: none;
  outline: none;
  flex: 1;
  font-size: 14px;
  padding: 4px 0;
  width: 100%;
}

.available-tags {
  margin-top: 8px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.available-tags-label {
  font-size: 12px;
  color: #6b7280;
  margin-right: 4px;
}

.available-tag-btn {
  padding: 4px 12px;
  background: #f3f4f6;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.available-tag-btn:hover {
  background: #e5e7eb;
}

.form-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  margin-top: 24px;
}

.btn {
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  border: none;
}

.btn-secondary {
  background: #f3f4f6;
  color: #374151;
}

.btn-secondary:hover {
  background: #e5e7eb;
}

.btn-primary {
  background: #3b82f6;
  color: #fff;
}

.btn-primary:hover {
  background: #2563eb;
}

.error-message {
  font-size: 12px;
  color: #ef4444;
  margin: 4px 0 0 0;
}

@media (max-width: 768px) {
  .task-form {
    padding: 20px;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .form-actions {
    flex-direction: column;
  }

  .btn {
    width: 100%;
  }
}
</style>
