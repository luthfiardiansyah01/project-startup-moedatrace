<template>
  <header class="header">
    <div class="header-content">
      <div class="left">
        <h1 class="platform-title">{{ config.platform_title }}</h1>
        <nav class="nav-links">
          <a href="#dashboard" :class="{ active: active === 'dashboard' }" @click.prevent="$emit('navigate','dashboard')">{{ t('Projects') }}</a>
          <a href="#learning" :class="{ active: active === 'learning' }" @click.prevent="$emit('navigate','learning')">{{ t('Learning') }}</a>
          <a href="#community" :class="{ active: active === 'community' }" @click.prevent="$emit('navigate','community')">{{ t('Community') }}</a>
        </nav>
      </div>

      <div class="right">
        <button class="icon-btn" @click="$emit('toggle-theme')">
          <span id="themeIcon">{{ isDarkMode ? '☀️' : '🌙' }}</span>
          <span class="label">{{ isDarkMode ? t('Light') : t('Dark') }}</span>
        </button>

        <button class="icon-btn" @click="$emit('toggle-lang')">
          <span id="themeIcon">{{ '🌐' }}</span>
          <span class="label">{{ langLabel }}</span>
        </button>

        <button class="mobile-menu" @click="$emit('toggleMobile')">{{ mobileOpen ? '✕' : '☰' }}</button>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: 'Header',
  data() {
    return {
      mobileOpen: false,
    };
  },
  props: {
    config: { type: Object, required: true },
    currentLang: { type: String, default: 'en' },
    isDarkMode: { type: Boolean, default: false },
    active: { type: String, default: 'dashboard' },
    mobileOpen: { type: Boolean, default: false }
  },
  computed: {
    langLabel() {
      return this.currentLang === 'en' ? 'ID' : 'EN';
    }
  },
  methods: {
    t(key) {
      const en = {
        Projects: 'Projects',
        Learning: 'Learning',
        Community: 'Community',
        Dark: 'Dark',
        Light: 'Light'
      };
      const id = {
        Projects: 'Proyek',
        Learning: 'Pembelajaran',
        Community: 'Komunitas',
        Dark: 'Gelap',
        Light: 'Terang'
      };
      return this.currentLang === 'en' ? en[key] || key : id[key] || key;
    },
    toggleMobile() {
      this.mobileOpen = !this.mobileOpen;
    },

    handleClickOutside(e) {
      // cek apakah klik terjadi di luar header
      if (!this.$el.contains(e.target)) {
        this.mobileOpen = false;
      }
    },
  },
  mounted() {
    // deteksi klik di luar elemen komponen
    document.addEventListener("click", this.handleClickOutside);
  },

  beforeUnmount() {
    // hapus event listener saat komponen dihancurkan
    document.removeEventListener("click", this.handleClickOutside);
  },
};
</script>

<style scoped>
.header {
    background: var(--bg-primary);
    padding: 1.2rem 2rem;
    box-shadow: var(--shadow-light);
    position: sticky;
    top: 0;
    z-index: 100;
    border-bottom: 1px solid var(--border-color);
    transition: all 0.3s ease;
}

.header-content {
    max-width: 1400px;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
}
.left {
  display: flex;
  align-items: center;
  flex-wrap: nowrap;        /* Pastikan tidak numpuk */
  gap: 12px;
  width: 100%;
  padding: 0 24px;
}
.right {
    display: flex;
    align-items: center;
    gap: 1rem;
}
.platform-title {
  font-size: 1.5rem;
    font-weight: 700;
    background: var(--accent-gradient);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  flex: 1 1 auto;           /* Biarkan h1 melebar, tapi tidak menumpuk */
  min-width: 0;             /* WAJIB: agar text bisa shrink/ellipsis */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;  /* Title panjang dipotong rapi */
}

.nav-links {
  display: flex;
  gap: 20px;
  flex-shrink: 0;           /* Jangan mengecil, tetap di kanan */
  margin-left: auto;        /* Tetap dorong ke kanan */
}

.nav-links a {
    color: var(--text-secondary);
    text-decoration: none;
    font-weight: 500;
    transition: color 0.3s;
    padding: 0.5rem 1rem;
    border-radius: 8px;
}

.nav-links a:hover, .nav-links a.active {
    color: var(--accent-primary);
    background: var(--hover-bg);
}

.nav-links a.active {
    font-weight: 600;
}

.icon-btn {
    background: var(--hover-bg);
    border: 1px solid var(--border-color);
    color: var(--text-primary);
    padding: 0.5rem 1rem;
    border-radius: 8px;
    cursor: pointer;
    font-size: 0.9rem;
    font-weight: 500;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.icon-btn:hover {
    background: var(--accent-primary);
    color: white;
    transform: translateY(-2px);
}

.mobile-menu {
    display: none;
    background: none;
    border: none;
    color: var(--text-primary);
    font-size: 1.5rem;
    cursor: pointer;
    padding: 0.5rem;
}

@media (max-width: 768px) {
    .header {
    padding: 1rem;
    }

    .nav-links {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: var(--bg-primary);
    flex-direction: column;
    padding: 1rem;
    box-shadow: var(--shadow-light);
    border-top: 1px solid var(--border-color);
    }

    .nav-links.active {
    display: flex;
    }

    .mobile-menu {
    display: block;
    }

    .right {
    gap: 0.5rem;
    }

    .icon-btn {
    padding: 0.4rem 0.8rem;
    font-size: 0.8rem;
    }
}
</style>