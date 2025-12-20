<template>
  <div class="dashboard">
    <Header :config="config" :currentLang="currentLang" :isDarkMode="isDarkMode" :active="activeSection" :mobileOpen="mobileOpen" @navigate="navigate" @toggle-theme="toggleTheme" @toggle-lang="toggleLang" @toggle-mobile="toggleMobile" />

    <div class="main-layout">
      <Sidebar :title="config.project_title" :updated="config.updated" :category="config.category_label" :phase="config.phase_label" :currentLang="currentLang" @open-position-detail="openJobModal" @open-all-positions="openAllPositions" />

      <main class="content">
        <section id="dashboard-section" class="section" v-show="activeSection==='dashboard'">
          <!-- Jika tes belum selesai, tampilkan tes kepribadian -->
          <PersonalityTestPage 
              v-if="!personalityDone"
              @finish-test="onPersonalityFinished"
          />

          <!-- Jika tes selesai, tampilkan AI Mentor + rekomendasi -->
          <div v-else>
            <AIMentorPersonal 
                :profile="personalityProfile"
                :score="personalityScore"
            />

          </div>
        </section>

        <!-- Trigger Button -->
        <!-- <button
          @click="openPositions"
          class="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition font-semibold"
        >
          🚀 Open Positions
        </button> -->

        <section id="learning-section" class="section" v-show="activeSection==='learning'">
          <h2>Learning</h2>
          <div class="grid">
            <LearningCard v-for="(l,i) in learning" :key="'ln'+i" :item="l" :currentLang="currentLang" @toast="pushToast" />
          </div>
        </section>

        <section id="community-section" class="section" v-show="activeSection==='community'">
          <h2>Community</h2>
          <CommunityCard title="Forums" description="Where people talk" :currentLang="currentLang" @toast="pushToast" />
        </section>
      </main>

      <aside class="rightbar">
        <!-- <Profile :name="user.name" :role="user.role" :currentLang="currentLang" @toast="pushToast" /> -->

        <UpcomingEvents :events="events" />
      </aside>

    </div>

    <JobApply :show="showJobModal" :activePosition="activePosition" :positions="positions" :currentLang="currentLang" @close="showJobModal=false" @view-detail="openJobModal" @upload="onResumeUpload" @toast="pushToast" @apply-position="applyPosition" @back="goBackToAllPositions">
      <!-- <template #positions>
        <ul>
          <li v-for="(p,i) in positions" :key="i">{{ p }}</li>
        </ul>
      </template> -->
    </JobApply>

    <!-- Toast -->
    <div id="toast" :class="{ show: toast.visible }">{{ toast.message }}</div>
  </div>
</template>

<script>
import Header from '@/components/Header.vue';
import Sidebar from '@/components/Sidebar.vue';
import ProjectCard from '@/components/ProjectCard.vue';
import LearningCard from '@/components/LearningCard.vue';
import CommunityCard from '@/components/CommunityCard.vue';
import CommentSection from '@/components/CommentSection.vue';
import JobApply from '@/components/JobApply.vue';
import Profile from '@/components/Profile.vue';
import UpcomingEvents from '@/components/UpcomingEvents.vue';
import PersonalityTestPage from '@/components/PersonalityTestPage.vue';
import AIMentorPersonal from '@/components/testpersonality/AIMentorPersonal.vue';

export default {
  name: 'Dashboard',

  components: {
    Header,
    Sidebar,
    ProjectCard,
    LearningCard,
    CommunityCard,
    CommentSection,
    JobApply,
    Profile,
    UpcomingEvents,
    AIMentorPersonal,
    PersonalityTestPage
  },

  data() {
    return {

      showJobModal: false,
      activePosition: null,
      showAllPositions: false,

      personalityDone: false,
      personalityScore: null,
      personalityProfile: null,
      /* =============================
         GLOBAL CONFIGURATION
      ==============================*/
      config: {
        platform_title: 'Startup MoedaTrace - AI Adaptive Learning Portal',
        tagline: 'Personalized Learning Meets Opportunity',
        project_title: 'AI-Powered Adaptive Learning Platform',
        project_description:
          "We're building an innovative AI-powered adaptive learning platform that personalizes education for students, fresh graduates, and professionals. The platform uses machine learning algorithms to analyze learning patterns and adjust content difficulty in real-time.",
        category_label: 'Web Development',
        phase_label: 'In Progress',
        updated: '2 hours ago'
      },

      /* =============================
         SECTION DATA
      ==============================*/
      learning: [
        { title: 'Intro to ML', summary: 'Basic ML concepts' },
        { title: 'Adaptive UX', summary: 'Designing adaptive experiences' }
      ],

      positions: ['Frontend Engineer', 'ML Engineer', 'Product Designer'],

      comments: [
        { author: 'John Doe', time: '3 hours ago', text: 'This looks amazing!' },
        { author: 'Maria Kim', time: '5 hours ago', text: 'Do you have mockups?' }
      ],

      user: {
        name: 'Luthfi',
        role: 'Founder & CEO'
      },

      /* =============================
         UI STATE
      ==============================*/
      currentLang: 'en',
      isDarkMode: false,
      activeSection: 'dashboard',
      mobileOpen: false,
      showJobModal: false,

      toast: {
        visible: false,
        message: ''
      },

      events: [
        { title: "Team Sync Meeting", description: "Progress update", date: "2025-02-22" },
        { title: "AI Model Review", description: "Accuracy evaluation", date: "2025-02-26" },
        { title: "Sprint Deadline", description: "Finish tasks", date: "2025-03-01" }
      ],

      activePosition: {},

      positions: [
        {
          title: "Frontend Engineer",
          short: "Vue.js, Dashboard UI",
          full:
            "Bertanggung jawab membangun UI interaktif, dashboard adaptive learning, dan integrasi API.",
          requirements: [
            "Vue 3",
            "Tailwind / CSS Variable",
            "REST API"
          ]
        },
        {
          title: "ML Engineer",
          short: "AI Recommendation System",
          full:
            "Mengembangkan model AI untuk rekomendasi learning path berbasis minat dan kepribadian.",
          requirements: [
            "Python",
            "Machine Learning",
            "Model Deployment"
          ]
        }
      ]
    };
  },

  methods: {
    /* =============================
       THEME SWITCHER
    ==============================*/
    toggleTheme() {
      this.isDarkMode = !this.isDarkMode;

      document.documentElement.setAttribute(
        'data-theme',
        this.isDarkMode ? 'dark' : 'light'
      );

      this.pushToast(
        this.isDarkMode
          ? '🌙 Dark mode activated!'
          : '☀️ Light mode activated!'
      );
    },

    /* =============================
       LANGUAGE SWITCHER
    ==============================*/
    toggleLang() {
      this.currentLang = this.currentLang === 'en' ? 'id' : 'en';

      this.pushToast(
        this.currentLang === 'en'
          ? '🌐 Language switched to English!'
          : '🌐 Bahasa diubah ke Indonesia!'
      );
    },

    /* =============================
       NAVIGATION
    ==============================*/
    navigate(section) {
      this.activeSection = section;
      this.mobileOpen = false; // close mobile menu automatically
    },

    toggleMobile() {
      this.mobileOpen = !this.mobileOpen;
    },

    /* =============================
       JOB APPLY MODAL
    ==============================*/
    openJobModal(position) {
      this.activePosition = position;
      this.showJobModal = true;
    },

    openAllPositions() {
      this.activePosition = null;
      this.showJobModal = true;
    },

    applyPosition(position) {
      this.pushToast(`🚀 Applied for ${position.title}!`);
      this.showJobModal = false;
    },

    goBackToAllPositions() {
      this.activePosition = null;
    },


    onResumeUpload(file) {
      console.log('Resume uploaded:', file);
      this.pushToast('📄 Resume uploaded successfully!');
    },

    /* =============================
       COMMENT SYSTEM
    ==============================*/
    onCommentPosted(comment) {
      this.comments.unshift(comment);
      this.pushToast('💬 Comment added!');
    },

    /* =============================
       TOAST SYSTEM
    ==============================*/
    pushToast(message) {
      this.toast.message = message;
      this.toast.visible = true;

      setTimeout(() => {
        this.toast.visible = false;
      }, 3000);
    },

    onPersonalityFinished(result) {
    this.personalityDone = true;
    this.personalityScore = result.score;
    this.personalityProfile = result.profile;

    this.pushToast("🎉 Tes kepribadian selesai! AI Mentor telah menyiapkan program belajarmu.");
  },
  }
};
</script>


<style scoped>
/* ================================
   GLOBAL DASHBOARD (NO SCOPED)
==================================*/
.dashboard {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: var(--bg-primary);
  color: var(--text-primary);
  overflow: hidden;
}

/* ================================
   Main Layout
==================================*/
.main-layout {
  display: flex;
  flex: 1;
  overflow: hidden;
}

/* ================================
   Sidebar
==================================*/
.sidebar {
  width: 320px;
  background: var(--bg-primary);
  padding: 2rem;
  overflow-y: auto;
  border-right: 1px solid var(--border-color);
  transition: all 0.3s ease;
}

.sidebar.mobile-hidden {
  transform: translateX(-100%);
}

/* ================================
   Right Bar
==================================*/
.rightbar {
  width: 450px;
  padding: 1.5rem;
  background: var(--bg-primary);
  border-left: 1px solid var(--border-color);
  overflow-y: auto;
}

/* ================================
   Content Area
==================================*/
.content {
  flex: 1;
  padding: 2rem;
  overflow-y: auto;
}

.section {
  display: block;
  transition: opacity 0.25s ease;
}

/* This fade effect makes section-switch smoother */
.section-enter-active,
.section-leave-active {
  transition: opacity .25s ease;
}
.section-enter-from,
.section-leave-to {
  opacity: 0;
}

/* ================================
   Grid layout
==================================*/
.grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  margin-top: 1rem;
}

/* ================================
   Toast Notification
==================================*/
#toast {
  position: fixed;
  bottom: -80px;
  left: 50%;
  transform: translateX(-50%);
  background: var(--accent-primary);
  color: white;
  padding: 1rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  transition: all 0.3s ease;
  opacity: 0;
  z-index: 9999;
}

#toast.show {
  bottom: 40px;
  opacity: 1;
}

/* ================================
   Responsive Design
==================================*/
@media (max-width: 1024px) {
  .sidebar {
    width: 260px;
  }
}

@media (max-width: 768px) {
  .main-layout {
    flex-direction: column;
  }

  .sidebar {
    width: 100%;
    padding: 1.25rem;
    border-right: none;
    border-bottom: 1px solid var(--border-color);
  }

  .rightbar {
    width: 100%;
    padding: 1rem;
    border-left: none;
    border-top: 1px solid var(--border-color);
  }

  .content {
    padding: 1rem;
  }
}

</style>
