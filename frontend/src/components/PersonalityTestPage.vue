<template>
  <div class="personality-test-page">
    <h2>Tes Kepribadianmu</h2>

    <!-- Progress Bar -->
    <div class="progress-bar-container">
      <div
        class="progress-bar"
        :style="{ width: ((currentIndex + 1) / questions.length) * 100 + '%' }"
      ></div>
    </div>

    <transition name="fade" mode="out-in">
      <div v-if="!finished" key="question">
        <TestQuestions
          :question="currentQuestion"
          @answer="onAnswer"
        />
        <p class="progress-text">
          Soal {{ currentIndex + 1 }} dari {{ questions.length }}
        </p>
      </div>

      <div v-else key="result">
        <TestResults
          :score="score"
          :profile="profile"
          :learning-recommendation="learningRecommendation"
          :working-style="workingStyleForDirector"
          @start-learning="startLearning"
        >
          <template #chart>
            <BigFiveRadarChart :score="score" />
          </template>
        </TestResults>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import TestQuestions from "./testpersonality/TestQuestions.vue";
import TestResults from "./testpersonality/TestResults.vue";

// =======================
// SOAL 25 PERTANYAAN BIG FIVE
// =======================
const questions = ref([
  { text: "Saya suka mencoba hal-hal baru.", trait: "Openness", options: generateOptions() },
  { text: "Saya menyukai seni dan musik.", trait: "Openness", options: generateOptions() },
  { text: "Saya cepat belajar hal baru.", trait: "Openness", options: generateOptions() },
  { text: "Saya suka eksplorasi ide kreatif.", trait: "Openness", options: generateOptions() },
  { text: "Saya berpikiran terbuka terhadap pengalaman baru.", trait: "Openness", options: generateOptions() },

  { text: "Saya menyelesaikan tugas dengan disiplin.", trait: "Conscientiousness", options: generateOptions() },
  { text: "Saya merencanakan pekerjaan dengan baik.", trait: "Conscientiousness", options: generateOptions() },
  { text: "Saya cenderung teratur dan sistematis.", trait: "Conscientiousness", options: generateOptions() },
  { text: "Saya dapat diandalkan dalam pekerjaan.", trait: "Conscientiousness", options: generateOptions() },
  { text: "Saya fokus hingga menyelesaikan pekerjaan.", trait: "Conscientiousness", options: generateOptions() },

  { text: "Saya nyaman berinteraksi dengan orang baru.", trait: "Extraversion", options: generateOptions() },
  { text: "Saya suka berbicara di depan umum.", trait: "Extraversion", options: generateOptions() },
  { text: "Saya energik dan aktif.", trait: "Extraversion", options: generateOptions() },
  { text: "Saya senang berada di keramaian.", trait: "Extraversion", options: generateOptions() },
  { text: "Saya mudah bersosialisasi.", trait: "Extraversion", options: generateOptions() },

  { text: "Saya mudah berempati terhadap orang lain.", trait: "Agreeableness", options: generateOptions() },
  { text: "Saya suka membantu orang lain.", trait: "Agreeableness", options: generateOptions() },
  { text: "Saya menghargai perasaan orang lain.", trait: "Agreeableness", options: generateOptions() },
  { text: "Saya berusaha menjaga hubungan harmonis.", trait: "Agreeableness", options: generateOptions() },
  { text: "Saya mudah berkolaborasi dalam tim.", trait: "Agreeableness", options: generateOptions() },

  { text: "Saya mudah merasa cemas.", trait: "Neuroticism", options: generateOptions() },
  { text: "Saya sering khawatir tentang hal kecil.", trait: "Neuroticism", options: generateOptions() },
  { text: "Saya mudah tersinggung secara emosional.", trait: "Neuroticism", options: generateOptions() },
  { text: "Saya sulit menenangkan diri ketika stres.", trait: "Neuroticism", options: generateOptions() },
  { text: "Saya cenderung overthinking.", trait: "Neuroticism", options: generateOptions() },
]);

function generateOptions() {
  return [
    { label: "Sangat Tidak Setuju", value: 1 },
    { label: "Tidak Setuju", value: 2 },
    { label: "Netral", value: 3 },
    { label: "Setuju", value: 4 },
    { label: "Sangat Setuju", value: 5 },
  ];
}

// =======================
// STATE
// =======================
const answers = ref([]);
const currentIndex = ref(0);
const finished = ref(false);
const score = ref({});
const profile = ref({});
const learningRecommendation = ref([]);
const workingStyleForDirector = ref([]);
const currentQuestion = computed(() => questions.value[currentIndex.value]);

// =======================
// HANDLE JAWABAN
// =======================
function onAnswer(value) {
  answers.value.push({ trait: currentQuestion.value.trait, value });
  if (currentIndex.value < questions.value.length - 1) {
    currentIndex.value++;
  } else {
    calculateScore();
    finished.value = true;
  }
}

// =======================
// HITUNG SKOR, PROFIL, DAN REKOMENDASI
// =======================
function calculateScore() {
  const traits = { Openness: 0, Conscientiousness: 0, Extraversion: 0, Agreeableness: 0, Neuroticism: 0 };

  answers.value.forEach(a => { if(traits[a.trait] !== undefined) traits[a.trait] += a.value; });

  score.value = traits;

  profile.value = {
    Openness: traits.Openness >= 20 ? "Kreatif & suka ide baru" : "Lebih tradisional",
    Conscientiousness: traits.Conscientiousness >= 20 ? "Disiplin & teratur" : "Fleksibel",
    Extraversion: traits.Extraversion >= 20 ? "Sosial & ekspresif" : "Introvert",
    Agreeableness: traits.Agreeableness >= 20 ? "Empatik & hangat" : "Mandiri",
    Neuroticism: traits.Neuroticism >= 20 ? "Sensitif & mudah cemas" : "Stabil secara emosional"
  };

  learningRecommendation.value = [
    { trait: "Openness", material: traits.Openness >= 20 ? "Materi kreatif & inovasi, eksperimen AI/ML" : "Materi dasar kreatifitas" },
    { trait: "Conscientiousness", material: traits.Conscientiousness >= 20 ? "Manajemen proyek, agile, disiplin kerja" : "Pengelolaan waktu & fleksibilitas" },
    { trait: "Extraversion", material: traits.Extraversion >= 20 ? "Kolaborasi tim, workshop komunikasi" : "Latihan komunikasi & presentasi" },
    { trait: "Agreeableness", material: traits.Agreeableness >= 20 ? "Leadership empatik, mentoring tim" : "Pengembangan kemampuan negosiasi & teamwork" },
    { trait: "Neuroticism", material: traits.Neuroticism >= 20 ? "Manajemen stres & mindfulness" : "Strategi emotional regulation" }
  ];

  workingStyleForDirector.value = [
    { trait: "Openness", advice: traits.Openness >= 20 ? "Lead innovation, encourage creative ideas" : "Focus on structured planning" },
    { trait: "Conscientiousness", advice: traits.Conscientiousness >= 20 ? "Focus on targets & KPI" : "Encourage flexible workflow" },
    { trait: "Extraversion", advice: traits.Extraversion >= 20 ? "Engage team & communicate effectively" : "Focus on deep work & reflection" },
    { trait: "Agreeableness", advice: traits.Agreeableness >= 20 ? "Promote collaboration & empathy" : "Balance assertiveness & decision-making" },
    { trait: "Neuroticism", advice: traits.Neuroticism >= 20 ? "Practice stress management & resilience" : "Maintain emotional stability" }
  ];
}

// =======================
// START LEARNING
// =======================
function startLearning() {
  finished.value = false;
  answers.value = [];
  currentIndex.value = 0;
}
</script>

<style scoped>
.personality-test-page {
  max-width: 800px;
  margin: 2rem auto;
  padding: 2rem;
  background: #1f2937;
  color: #fff;
  border-radius: 12px;
}

.progress-bar-container {
  width: 100%;
  height: 12px;
  background: #374151;
  border-radius: 6px;
  margin-bottom: 1rem;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  background: #10b981;
  width: 0%;
  transition: width 0.4s ease;
}

.progress-text {
  margin-top: 0.5rem;
  opacity: 0.8;
  font-size: 0.9rem;
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
