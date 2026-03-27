export const TASK_STATUS = {
  TODO: 'todo',
  IN_PROGRESS: 'in_progress',
  DONE: 'done'
}

export const TASK_PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high'
}

export const STATUS_LABELS = {
  [TASK_STATUS.TODO]: '待办',
  [TASK_STATUS.IN_PROGRESS]: '进行中',
  [TASK_STATUS.DONE]: '已完成'
}

export const PRIORITY_LABELS = {
  [TASK_PRIORITY.LOW]: '低',
  [TASK_PRIORITY.MEDIUM]: '中',
  [TASK_PRIORITY.HIGH]: '高'
}

export const STATUS_COLORS = {
  [TASK_STATUS.TODO]: '#6b7280',
  [TASK_STATUS.IN_PROGRESS]: '#3b82f6',
  [TASK_STATUS.DONE]: '#10b981'
}

export const PRIORITY_COLORS = {
  [TASK_PRIORITY.LOW]: '#10b981',
  [TASK_PRIORITY.MEDIUM]: '#f59e0b',
  [TASK_PRIORITY.HIGH]: '#ef4444'
}

export const DEFAULT_TAGS = ['工作', '学习', '生活', '健康', '项目']

export const STORAGE_KEY = 'task-manager-vue3-data'
