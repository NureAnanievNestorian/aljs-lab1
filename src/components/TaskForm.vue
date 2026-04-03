<script setup>
const props = defineProps({
  modelValue: {
    type: String,
    required: true,
  },
  maxLength: {
    type: Number,
    required: true,
  },
})

const emit = defineEmits(['add-task', 'update:modelValue'])

function submitTask() {
  emit('add-task', props.modelValue)
}
</script>

<template>
  <form class="task-form" @submit.prevent="submitTask">
    <label class="sr-only" for="task-input">Нова задача</label>
    <input
      id="task-input"
      :value="modelValue"
      :maxlength="maxLength"
      type="text"
      name="task"
      placeholder="Введіть задачу"
      @input="$emit('update:modelValue', $event.target.value)"
    />
    <button type="submit">Додати</button>
  </form>
</template>
