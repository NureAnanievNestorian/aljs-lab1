<script setup>
defineProps({
  task: {
    type: Object,
    required: true,
  },
})

defineEmits(['toggle-task', 'remove-task'])
</script>

<template>
  <li class="task-item" :class="{ completed: task.completed }">
    <label class="task-status">
      <input
        :checked="task.completed"
        type="checkbox"
        @change="$emit('toggle-task')"
      />
      <span class="task-text">{{ task.text }}</span>
    </label>

    <button type="button" class="delete-button" @click="$emit('remove-task')">
      Видалити
    </button>
  </li>
</template>
