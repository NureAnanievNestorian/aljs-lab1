<script setup>
import TaskFilters from './components/TaskFilters.vue'
import TaskForm from './components/TaskForm.vue'
import TaskList from './components/TaskList.vue'
import { MAX_TASK_LENGTH, FILTER_OPTIONS } from './constants/task'
import { useTasks } from './composables/useTasks'

const {
  filter,
  taskText,
  filteredTasks,
  addTask,
  toggleTask,
  removeTask,
} = useTasks()
</script>

<template>
  <main class="page-shell">
    <section class="todo-app">
      <h1>Список задач TO-DO List</h1>

      <TaskForm
        v-model="taskText"
        :max-length="MAX_TASK_LENGTH"
        @add-task="addTask"
      />

      <TaskFilters
        :current-filter="filter"
        :options="FILTER_OPTIONS"
        @change-filter="filter = $event"
      />

      <TaskList
        :tasks="filteredTasks"
        :current-filter="filter"
        @toggle-task="toggleTask"
        @remove-task="removeTask"
      />
    </section>
  </main>
</template>
