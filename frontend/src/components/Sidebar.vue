<template>
  <aside class="sidebar" :class="{ 'mobile-hidden': isMobileHidden }">
    <!-- User Profile -->
    <div class="user-profile">
      <div class="user-avatar">👤</div>

      <div>
        <div class="user-name">{{ user.name }}</div>
        <div class="user-title">{{ user.title }}</div>
      </div>
    </div>

    <!-- Project Info -->
    <div class="sidebar-section">
      <h3>{{ t("Project Info") }}</h3>

      <div class="info-item">
        <span class="info-icon">📝</span>
        <div>
          <div class="info-label">{{ t("Description:") }}</div>
          <div class="info-value">
            {{ project.description }}
          </div>
        </div>
      </div>

      <div class="info-item">
        <span class="info-icon">🕒</span>
        <div>
          <div class="info-label">{{ t("Updated:") }}</div>
          <div class="info-value">
            {{ project.updated }}
          </div>
        </div>
      </div>

      <div class="info-item">
        <span class="info-icon">📂</span>
        <div>
          <div class="info-label">{{ t("Category:") }}</div>
          <div class="info-value">
            {{ project.category }}
          </div>
        </div>
      </div>

      <div class="info-item">
        <span class="info-icon">🎯</span>
        <div>
          <div class="info-label">{{ t("Phase:") }}</div>
          <span class="badge">
            {{ project.phase }}
          </span>
        </div>
      </div>
    </div>

    <!-- Open Positions -->
    <div class="sidebar-section">
      <h3>{{ t("Open Positions") }}</h3>

      <div
        v-for="(pos, i) in positions"
        :key="i"
        class="position-item"
        @click="$emit('open-position-detail', pos)"
      >
        <div class="position-title">{{ pos.title }}</div>
        <div class="position-short">{{ pos.short }}</div>
      </div>
      <!-- BUTTON (EXPLICIT) -->
      <button
        class="open-positions-btn"
        @click="$emit('open-all-positions')"
      >
        🚀 {{ t("Open Positions") }}
      </button>
    </div>

    <!-- Team Members -->
    <div class="sidebar-section">
      <h3>{{ t("Team Members") }}</h3>
      <div class="team-members">
        <div
          v-for="(member, index) in team"
          :key="index"
          class="team-avatar"
        >
          {{ member.initial }}
        </div>
      </div>
    </div>
  </aside>
</template>

<script>
export default {
  name: "Sidebar",

  props: {
    user: {
      type: Object,
      default: () => ({
        name: "Sarah Anderson",
        title: "Full Stack Developer"
      })
    },

    project: {
      type: Object,
      default: () => ({
        description: "AI-powered platform for adaptive learning",
        updated: "2 hours ago",
        category: "Web Development",
        phase: "In Progress"
      })
    },

    team: {
      type: Array,
      default: () => [
        { initial: "SA" },
        { initial: "JD" },
        { initial: "MK" },
        { initial: "+2" }
      ]
    },

    isMobileHidden: {
      type: Boolean,
      default: false
    },

    lang: {
      type: String,
      default: "en"
    },
    positions: {
      type: Array,
      default: () => []
    }
  },

  methods: {

    t(text) {
      // Sistem terjemahan sederhana berdasarkan prop lang
      const dictionary = {
        "Project Info": { id: "Info Proyek" },
        "Description:": { id: "Deskripsi:" },
        "Updated:": { id: "Diperbarui:" },
        "Category:": { id: "Kategori:" },
        "Phase:": { id: "Fase:" },
        "Team Members": { id: "Anggota Tim" },
        "View Open Positions": { id: "Lihat Posisi Terbuka" }
      };

      if (this.lang === "id" && dictionary[text]) {
        return dictionary[text].id;
      }

      return text;
    }
  }
};
</script>

<style scoped>
.sidebar {
    width: 320px;
    background: var(--bg-primary);
    padding: 2rem;
    overflow-y: auto;
    border-right: 1px solid var(--border-color);
    height: 100%;
    transition: all 0.3s ease;
}

.sidebar.mobile-hidden {
    transform: translateX(-100%);
}

.user-profile {
    text-align: center;
    margin-bottom: 2rem;
    padding-bottom: 2rem;
    border-bottom: 2px solid var(--border-color);
}

.user-avatar {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: var(--accent-gradient);
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1rem;
    font-size: 2rem;
    color: white;
}

.user-name {
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 0.25rem;
}

.user-title {
    font-size: 0.9rem;
    color: var(--text-muted);
}

@media (max-width: 1024px) {
    .sidebar {
    width: 280px;
    padding: 1.5rem;
    }
}

@media (max-width: 768px) {
    .container {
    flex-direction: column;
    }

    .sidebar {
    width: 100%;
    height: auto;
    border-right: none;
    border-bottom: 1px solid var(--border-color);
    padding: 1rem;
    }

    .user-profile {
    display: flex;
    align-items: center;
    text-align: left;
    margin-bottom: 1rem;
    padding-bottom: 1rem;
    }

    .user-avatar {
    width: 60px;
    height: 60px;
    margin: 0 1rem 0 0;
    font-size: 1.5rem;
    }

    .sidebar-section {
    margin-bottom: 1rem;
    }

    .sidebar-section h3 {
    font-size: 0.8rem;
    margin-bottom: 0.5rem;
    }
}

.sidebar-section {
    margin-bottom: 2rem;
}

.sidebar-section h3 {
    font-size: 0.85rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: var(--text-muted);
    margin-bottom: 1rem;
    font-weight: 600;
}

.info-item {
    display: flex;
    align-items: flex-start;
    margin-bottom: 1rem;
    font-size: 0.9rem;
}

.info-icon {
    margin-right: 0.75rem;
    color: var(--accent-primary);
    font-size: 1.1rem;
}

.info-label {
    color: var(--text-muted);
    margin-right: 0.5rem;
    font-weight: 500;
}

.info-value {
    color: var(--text-primary);
    font-weight: 600;
}

.badge {
    display: inline-block;
    padding: 0.35rem 0.75rem;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: 600;
    background: var(--accent-gradient);
    color: white;
}

.position-item {
  background: var(--card-bg);
  padding: 0.85rem;
  border-radius: 10px;
  margin-bottom: 0.75rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.position-item:hover {
  background: var(--card-hover);
}

.position-title {
  font-weight: 600;
}

.position-short {
  font-size: 0.85rem;
  color: var(--text-muted);
}

.open-positions-btn { 
  width: 100%; 
  padding: 0.9rem; 
  background: var(--accent-gradient); 
  color: white; 
  border: none; 
  border-radius: 8px; 
  font-weight: 600; 
  font-size: 0.95rem; 
  cursor: pointer; 
  transition: transform 0.2s, 
  box-shadow 0.2s; 
  margin-top: 1rem; 
} 

.open-positions-btn:hover { 
  transform: translateY(-2px); 
  box-shadow: var(--shadow-medium); 
}


.team-members {
    display: flex;
    gap: 0.5rem;
    margin-top: 1rem;
    flex-wrap: wrap;
}

.team-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: var(--accent-gradient);
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 0.9rem;
    font-weight: 600;
    border: 2px solid var(--bg-primary);
}
</style>