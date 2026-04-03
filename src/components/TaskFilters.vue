<script setup>
defineProps({
  currentFilter: {
    type: String,
    required: true,
  },
  options: {
    type: Array,
    required: true,
  },
})

defineEmits(['change-filter'])
</script>

<template>
  <div class="filters" role="group" aria-label="Фільтрація задач">
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      class="filter-button"
      :class="{ active: currentFilter === option.value }"
      @click="$emit('change-filter', option.value)"
    >
      {{ option.label }}
    </button>
  </div>
</template>
