<template>
  <div class="task-filter">
    <div class="filter-section">
      <div class="search-box">
        <span class="search-icon">🔍</span>
        <input
          v-model="localSearchQuery"
          type="text"
          placeholder="搜索任务标题或描述..."
          class="search-input"
        />
      </div>
    </div>

    <div class="filter-controls">
      <div class="filter-row">
        <div class="filter-group">
          <label class="filter-label">状态</label>
          <select v-model="localFilterStatus" class="filter-select">
            <option value="all">全部</option>
            <option value="todo">待办</option>
            <option value="in_progress">进行中</option>
            <option value="done">已完成</option>
          </select>
        </div>

        <div class="filter-group">
          <label class="filter-label">优先级</label>
          <select v-model="localFilterPriority" class="filter-select">
            <option value="all">全部</option>
            <option value="high">高</option>
            <option value="medium">中</option>
            <option value="low">低</option>
          </select>
        </div>

        <div class="filter-group">
          <label class="filter-label">排序</label>
          <select v-model="localSortBy" class="filter-select">
            <option value="dueDate">截止日期</option>
            <option value="priority">优先级</option>
            <option value="createdAt">创建时间</option>
            <option value="title">标题</option>
          </select>
        </div>

        <div class="filter-group">
          <label class="filter-label">顺序</label>
          <select v-model="localSortOrder" class="filter-select">
            <option value="asc">升序</option>
            <option value="desc">降序</option>
          </select>
        </div>
      </div>

      <div class="filter-row tags-filter" v-if="availableTags.length > 0">
        <div class="filter-group full-width">
          <label class="filter-label">标签筛选</label>
          <div class="tags-container">
            <button
              v-for="tag in availableTags"
              :key="tag"
              :class="['tag-btn', { active: localFilterTags.includes(tag) }]"
              @click="toggleTag(tag)"
            >
              {{ tag }}
            </button>
          </div>
        </div>
      </div>

      <div class="filter-row" v-if="hasActiveFilters">
        <button class="clear-filters-btn" @click="clearFilters">
          🔄 清除筛选
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue'

const props = defineProps({
  searchQuery: {
    type: String,
    default: ''
  },
  filterStatus: {
    type: String,
    default: 'all'
  },
  filterPriority: {
    type: String,
    default: 'all'
  },
  filterTags: {
    type: Array,
    default: () => []
  },
  sortBy: {
    type: String,
    default: 'dueDate'
  },
  sortOrder: {
    type: String,
    default: 'asc'
  },
  availableTags: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['update:searchQuery', 'update:filterStatus', 'update:filterPriority', 'update:filterTags', 'update:sortBy', 'update:sortOrder'])

const localSearchQuery = ref(props.searchQuery)
const localFilterStatus = ref(props.filterStatus)
const localFilterPriority = ref(props.filterPriority)
const localFilterTags = ref([...props.filterTags])
const localSortBy = ref(props.sortBy)
const localSortOrder = ref(props.sortOrder)

watch(localSearchQuery, (value) => {
  emit('update:searchQuery', value)
})

watch(localFilterStatus, (value) => {
  emit('update:filterStatus', value)
})

watch(localFilterPriority, (value) => {
  emit('update:filterPriority', value)
})

watch(localFilterTags, (value) => {
  emit('update:filterTags', value)
}, { deep: true })

watch(localSortBy, (value) => {
  emit('update:sortBy', value)
})

watch(localSortOrder, (value) => {
  emit('update:sortOrder', value)
})

const hasActiveFilters = computed(() => {
  return localSearchQuery.value !== '' ||
         localFilterStatus.value !== 'all' ||
         localFilterPriority.value !== 'all' ||
         localFilterTags.value.length > 0
})

const toggleTag = (tag) => {
  const index = localFilterTags.value.indexOf(tag)
  if (index === -1) {
    localFilterTags.value.push(tag)
  } else {
    localFilterTags.value.splice(index, 1)
  }
}

const clearFilters = () => {
  localSearchQuery.value = ''
  localFilterStatus.value = 'all'
  localFilterPriority.value = 'all'
  localFilterTags.value = []
}
</script>

<style scoped>
.task-filter {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.filter-section {
  margin-bottom: 20px;
}

.search-box {
  position: relative;
  display: flex;
  align-items: center;
}

.search-icon {
  position: absolute;
  left: 14px;
  font-size: 18px;
  color: #9ca3af;
}

.search-input {
  width: 100%;
  padding: 12px 12px 12px 44px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
  transition: border-color 0.2s;
}

.search-input:focus {
  outline: none;
  border-color: #3b82f6;
}

.filter-controls {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.filter-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: flex-end;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 140px;
}

.filter-group.full-width {
  width: 100%;
}

.filter-label {
  font-size: 13px;
  font-weight: 600;
  color: #374151;
}

.filter-select {
  padding: 10px 12px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
  background: #fff;
  cursor: pointer;
  transition: border-color 0.2s;
}

.filter-select:focus {
  outline: none;
  border-color: #3b82f6;
}

.tags-filter {
  padding-top: 8px;
  border-top: 1px solid #e5e7eb;
}

.tags-container {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag-btn {
  padding: 6px 14px;
  border: 2px solid #e5e7eb;
  border-radius: 20px;
  background: #fff;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
}

.tag-btn:hover {
  border-color: #3b82f6;
  color: #3b82f6;
}

.tag-btn.active {
  background: #3b82f6;
  border-color: #3b82f6;
  color: #fff;
}

.clear-filters-btn {
  padding: 8px 16px;
  background: #f3f4f6;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  cursor: pointer;
  transition: background 0.2s;
  display: flex;
  align-items: center;
  gap: 6px;
}

.clear-filters-btn:hover {
  background: #e5e7eb;
}

@media (max-width: 768px) {
  .task-filter {
    padding: 16px;
  }

  .filter-row {
    flex-direction: column;
    gap: 12px;
  }

  .filter-group {
    width: 100%;
  }

  .tags-container {
    gap: 6px;
  }

  .tag-btn {
    padding: 5px 12px;
    font-size: 12px;
  }
}
</style>
