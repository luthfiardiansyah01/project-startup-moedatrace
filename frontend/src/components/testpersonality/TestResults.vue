<template>
  <div class="result-box">
    <h2>Hasil Tes Kepribadian</h2>

    <div v-for="(v,key) in score" :key="key" class="trait-container">
      <div class="trait-header">
        <span>{{ key }}</span>
        <span>{{ v }}/5</span>
      </div>
      <div class="trait-bar-bg">
        <div class="trait-bar-fill" :style="{ width: (v / 5 * 100) + '%' }"></div>
      </div>
      <p class="trait-desc">{{ profile[key] }}</p>
      <p class="trait-material">Rekomendasi Materi: {{ learningRecommendation.find(l => l.trait === key)?.material }}</p>
      <p class="trait-advice">Tips Direktur: {{ workingStyle.find(w => w.trait === key)?.advice }}</p>
    </div>

    <button class="start-btn" @click="$emit('start-learning')">
      Mulai Program Belajar
    </button>
  </div>
</template>

<script setup>
defineProps({
  score: Object,
  profile: Object,
  learningRecommendation: Array,
  workingStyle: Array
});
</script>

<style scoped>
.result-box {
  padding: 1rem;
}

.trait-container {
  margin-bottom: 1.2rem;
}

.trait-header {
  display: flex;
  justify-content: space-between;
  font-weight: 600;
  margin-bottom: 0.3rem;
}

.trait-bar-bg {
  width: 100%;
  height: 14px;
  background: #374151;
  border-radius: 6px;
  overflow: hidden;
}

.trait-bar-fill {
  height: 100%;
  background: #10b981;
  width: 0%;
  transition: width 0.5s ease;
}

.trait-desc, .trait-material, .trait-advice {
  font-size: 0.9rem;
  opacity: 0.85;
  margin-top: 0.2rem;
}

.start-btn {
  margin-top: 1.5rem;
  background: #059669;
  color: white;
  padding: 0.8rem 1.4rem;
  border: none;
  border-radius: 10px;
  cursor: pointer;
}
.start-btn:hover {
  background: #047857;
}
</style>
