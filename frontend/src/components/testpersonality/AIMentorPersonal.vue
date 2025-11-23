<template>
  <div class="ai-mentor-central">
    <div class="mentor-header">
      <h2>AI Personal Learning Agent</h2>
      <p>Halo {{ userName }}! Saya siap membimbing perjalanan belajarmu 🎯</p>
    </div>

    <div class="mentor-body">
      <div class="messages">
        <div v-for="(msg,i) in messages" :key="i" :class="['message', msg.type]">
          <span>{{ msg.text }}</span>
        </div>
      </div>

      <div class="input-section">
        <input 
          type="text" 
          v-model="input" 
          placeholder="Tanya AI Mentor tentang materi atau proyek..." 
          @keyup.enter="sendMessage"
        />
        <button @click="sendMessage">Send</button>
      </div>
    </div>

    <!-- Panel rekomendasi singkat -->
    <div class="recommendations">
      <h4>Rekomendasi untukmu:</h4>
      <ul>
        <li v-for="(rec,i) in recommendations" :key="i">{{ rec }}</li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

defineProps({
  profile: Object,
  score: Object
});

const aiMessage = computed(() => {
  return `
Saya sudah membaca hasil kepribadian kamu!

🧠 Openness: ${score.Openness}
🎯 Conscientiousness: ${score.Conscientiousness}

Berdasarkan profilmu, saya menyarankan:

1. Belajar "${suggestedLearning}"
2. Mengerjakan proyek "${suggestedProject}"
3. Teknik belajar yang cocok: "${learningMode}"
`;
});

const userName = 'Luthfi';
const input = ref('');
const messages = ref([
  { text: 'Halo! Saya adalah AI Personal Learning Agentmu. Apa yang ingin kamu pelajari hari ini?', type: 'ai' }
]);
const recommendations = ref([
  'Pelajari "Adaptive UX Design"',
  'Mulai project "Mini ML Predictor"',
  'Tingkatkan skill "Data Visualization"'
]);

const sendMessage = () => {
  if (!input.value.trim()) return;

  // Tambah pesan user
  messages.value.push({ text: input.value, type: 'user' });

  // Simulasi AI response (bisa dihubungkan ke API AI nyata)
  setTimeout(() => {
    messages.value.push({ text: `AI Mentor: Menarik! Saya sarankan kamu mulai dengan "${input.value}" secara bertahap.`, type: 'ai' });
    // Bisa update rekomendasi berdasarkan input
    recommendations.value.unshift(`Coba eksplor "${input.value}" hari ini`);
  }, 800);

  input.value = '';
}
</script>

<style scoped>
.ai-mentor-central {
  max-width: 750px;
  margin: 2rem auto;
  background: #1f2937;
  color: #f9fafb;
  border-radius: 12px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  box-shadow: 0 6px 20px rgba(0,0,0,0.25);
}

.mentor-header {
  text-align: center;
}

.mentor-body {
  display: flex;
  flex-direction: column;
  height: 400px;
  gap: 12px;
}

.messages {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.message {
  padding: 8px 12px;
  border-radius: 12px;
  max-width: 80%;
}

.message.ai { background: #374151; align-self: flex-start; }
.message.user { background: #2563eb; align-self: flex-end; }

.input-section {
  display: flex;
  gap: 8px;
}

.input-section input {
  flex: 1;
  padding: 8px 12px;
  border-radius: 12px;
  border: none;
  outline: none;
}

.input-section button {
  background: #2563eb;
  color: white;
  padding: 8px 12px;
  border-radius: 12px;
  border: none;
  cursor: pointer;
}

.recommendations {
  background: #111827;
  padding: 12px;
  border-radius: 12px;
}

.recommendations ul {
  list-style: inside disc;
  margin: 0;
  padding: 0;
}

.recommendations li {
  margin-bottom: 4px;
}

@media (max-width: 768px) {
  .ai-mentor-central { width: 95%; margin: 1rem auto; }
}
</style>
