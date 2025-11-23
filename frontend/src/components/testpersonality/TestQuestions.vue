<template>
  <div class="test-question">
    <p>{{ question.text }}</p>
    <div class="options">
      <button 
        v-for="o in question.options" 
        :key="o.label" 
        @click="$emit('answer', o.value)"
      >
        {{ o.label }}
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  question: Object
});
</script>

<style scoped>
.options { display: flex; flex-direction: column; gap: 0.8rem; margin-top: 1rem; }
button { padding: 0.5rem 1rem; border-radius: 8px; border: none; cursor: pointer; background: #2563eb; color: white; text-align: left; }
button:hover { background: #1d4ed8; }
</style>
