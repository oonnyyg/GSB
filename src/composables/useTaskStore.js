import { ref, computed, watch, onMounted } from 'vue'
import { TASK_STATUS, STORAGE_KEY, DEFAULT_TAGS } from '../constants.js'

function getDemoData() {
  const now = new Date()
  const tomorrow = new Date(now)
  tomorrow.setDate(tomorrow.getDate() + 1)
  const nextWeek = new Date(now)
  nextWeek.setDate(nextWeek.getDate() + 7)

  return {
    tasks: [
      {
        id: '1',
        title: '完成项目需求文档',
        description: '编写详细的项目需求分析文档，包括功能规格和技术要求',
        status: TASK_STATUS.IN_PROGRESS,
        priority: 'high',
        dueDate: tomorrow.toISOString().split('T')[0],
        tags: ['工作', '项目'],
        createdAt: now.toISOString(),
        updatedAt: now.toISOString()
      },
      {
        id: '2',
        title: '学习 Vue 3 Composition API',
        description: '深入学习 Vue 3 的组合式 API，掌握 setup 语法和响应式原理',
        status: TASK_STATUS.TODO,
        priority: 'medium',
        dueDate: nextWeek.toISOString().split('T')[0],
        tags: ['学习'],
        createdAt: now.toISOString(),
        updatedAt: now.toISOString()
      },
      {
        id: '3',
        title: '健身锻炼',
        description: '每周至少进行3次健身，保持身体健康',
        status: TASK_STATUS.TODO,
        priority: 'low',
        dueDate: null,
        tags: ['健康', '生活'],
        createdAt: now.toISOString(),
        updatedAt: now.toISOString()
      },
      {
        id: '4',
        title: '代码审查',
        description: '审查团队成员提交的代码，确保代码质量',
        status: TASK_STATUS.DONE,
        priority: 'medium',
        dueDate: now.toISOString().split('T')[0],
        tags: ['工作'],
        createdAt: now.toISOString(),
        updatedAt: now.toISOString()
      },
      {
        id: '5',
        title: '阅读技术文章',
        description: '阅读最新的技术文章，了解行业动态',
        status: TASK_STATUS.TODO,
        priority: 'low',
        dueDate: null,
        tags: ['学习'],
        createdAt: now.toISOString(),
        updatedAt: now.toISOString()
      },
      {
        id: '6',
        title: '准备团队会议',
        description: '准备每周团队会议的议程和资料',
        status: TASK_STATUS.IN_PROGRESS,
        priority: 'high',
        dueDate: tomorrow.toISOString().split('T')[0],
        tags: ['工作', '项目'],
        createdAt: now.toISOString(),
        updatedAt: now.toISOString()
      }
    ],
    customTags: [...DEFAULT_TAGS]
  }
}

export function useTaskStore() {
  const tasks = ref([])
  const customTags = ref([...DEFAULT_TAGS])
  
  const searchQuery = ref('')
  const filterStatus = ref('all')
  const filterPriority = ref('all')
  const filterTags = ref([])
  const sortBy = ref('dueDate')
  const sortOrder = ref('asc')

  const loadFromStorage = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const data = JSON.parse(stored)
        tasks.value = data.tasks || []
        customTags.value = data.customTags || [...DEFAULT_TAGS]
      } else {
        const demoData = getDemoData()
        tasks.value = demoData.tasks
        customTags.value = demoData.customTags
      }
    } catch (error) {
      console.error('Error loading from storage:', error)
      const demoData = getDemoData()
      tasks.value = demoData.tasks
      customTags.value = demoData.customTags
    }
  }

  const saveToStorage = () => {
    try {
      const data = {
        tasks: tasks.value,
        customTags: customTags.value
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch (error) {
      console.error('Error saving to storage:', error)
    }
  }

  const generateId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2)
  }

  const addTask = (taskData) => {
    const now = new Date().toISOString()
    const newTask = {
      id: generateId(),
      ...taskData,
      createdAt: now,
      updatedAt: now
    }
    tasks.value.push(newTask)
    return newTask
  }

  const updateTask = (taskId, taskData) => {
    const index = tasks.value.findIndex(t => t.id === taskId)
    if (index !== -1) {
      tasks.value[index] = {
        ...tasks.value[index],
        ...taskData,
        updatedAt: new Date().toISOString()
      }
      return tasks.value[index]
    }
    return null
  }

  const deleteTask = (taskId) => {
    const index = tasks.value.findIndex(t => t.id === taskId)
    if (index !== -1) {
      tasks.value.splice(index, 1)
      return true
    }
    return false
  }

  const toggleTaskStatus = (taskId) => {
    const task = tasks.value.find(t => t.id === taskId)
    if (task) {
      if (task.status === TASK_STATUS.TODO) {
        task.status = TASK_STATUS.IN_PROGRESS
      } else if (task.status === TASK_STATUS.IN_PROGRESS) {
        task.status = TASK_STATUS.DONE
      } else {
        task.status = TASK_STATUS.TODO
      }
      task.updatedAt = new Date().toISOString()
    }
  }

  const addTag = (tag) => {
    if (!customTags.value.includes(tag)) {
      customTags.value.push(tag)
    }
  }

  const deleteTag = (tag) => {
    const index = customTags.value.indexOf(tag)
    if (index !== -1) {
      customTags.value.splice(index, 1)
      tasks.value.forEach(task => {
        const tagIndex = task.tags.indexOf(tag)
        if (tagIndex !== -1) {
          task.tags.splice(tagIndex, 1)
        }
      })
    }
  }

  const filteredTasks = computed(() => {
    let result = [...tasks.value]

    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase()
      result = result.filter(task => 
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query)
      )
    }

    if (filterStatus.value !== 'all') {
      result = result.filter(task => task.status === filterStatus.value)
    }

    if (filterPriority.value !== 'all') {
      result = result.filter(task => task.priority === filterPriority.value)
    }

    if (filterTags.value.length > 0) {
      result = result.filter(task => 
        filterTags.value.some(tag => task.tags.includes(tag))
      )
    }

    result.sort((a, b) => {
      let comparison = 0
      
      switch (sortBy.value) {
        case 'dueDate':
          if (!a.dueDate && !b.dueDate) comparison = 0
          else if (!a.dueDate) comparison = 1
          else if (!b.dueDate) comparison = -1
          else comparison = new Date(a.dueDate) - new Date(b.dueDate)
          break
        case 'priority':
          const priorityOrder = { high: 0, medium: 1, low: 2 }
          comparison = priorityOrder[a.priority] - priorityOrder[b.priority]
          break
        case 'createdAt':
          comparison = new Date(a.createdAt) - new Date(b.createdAt)
          break
        case 'title':
          comparison = a.title.localeCompare(b.title)
          break
      }

      return sortOrder.value === 'asc' ? comparison : -comparison
    })

    return result
  })

  const stats = computed(() => {
    const total = tasks.value.length
    const todo = tasks.value.filter(t => t.status === TASK_STATUS.TODO).length
    const inProgress = tasks.value.filter(t => t.status === TASK_STATUS.IN_PROGRESS).length
    const done = tasks.value.filter(t => t.status === TASK_STATUS.DONE).length
    const overdue = tasks.value.filter(t => {
      if (!t.dueDate || t.status === TASK_STATUS.DONE) return false
      return new Date(t.dueDate) < new Date()
    }).length

    return { total, todo, inProgress, done, overdue }
  })

  watch([tasks, customTags], saveToStorage, { deep: true })

  onMounted(() => {
    loadFromStorage()
  })

  return {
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
    addTag,
    deleteTag,
    loadFromStorage,
    saveToStorage
  }
}
