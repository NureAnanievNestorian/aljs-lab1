<script setup>
import TaskItem from './TaskItem.vue'

defineProps({
  tasks: {
    type: Array,
    required: true,
  },
  currentFilter: {
    type: String,
    required: true,
  },
})

defineEmits(['toggle-task', 'remove-task'])

const emptyStateMessages = {
  all: 'Список задач поки що порожній.',
  active: 'Активних задач зараз немає.',
  completed: 'Ще немає виконаних задач.',
}
</script>

<template>
  <section class="task-list">
    <ul v-if="tasks.length > 0">
      <TaskItem
        v-for="task in tasks"
        :key="task.id"
        :task="task"
        @toggle-task="$emit('toggle-task', task.id)"
        @remove-task="$emit('remove-task', task.id)"
      />
    </ul>

    <p v-else class="empty-state">
      {{ emptyStateMessages[currentFilter] }}
    </p>
  </section>
</template>
