import { computed, ref } from 'vue'
import { FILTERS, MAX_TASK_LENGTH } from '../constants/task'

export function useTasks() {
  const tasks = ref([])
  const filter = ref(FILTERS.ALL)
  const taskText = ref('')
  const nextTaskId = ref(1)

  const filteredTasks = computed(() => {
    if (filter.value === FILTERS.ACTIVE) {
      return tasks.value.filter((task) => !task.completed)
    }

    if (filter.value === FILTERS.COMPLETED) {
      return tasks.value.filter((task) => task.completed)
    }

    return tasks.value
  })

  function addTask(text) {
    const normalizedTask = text.trim().slice(0, MAX_TASK_LENGTH)

    if (!normalizedTask) {
      return
    }

    tasks.value.unshift({
      id: nextTaskId.value,
      text: normalizedTask,
      completed: false,
    })

    nextTaskId.value += 1
    taskText.value = ''
  }

  function toggleTask(taskId) {
    const task = tasks.value.find((item) => item.id === taskId)

    if (task) {
      task.completed = !task.completed
    }
  }

  function removeTask(taskId) {
    tasks.value = tasks.value.filter((task) => task.id !== taskId)
  }

  return {
    filter,
    filteredTasks,
    taskText,
    tasks,
    addTask,
    removeTask,
    toggleTask,
  }
}
