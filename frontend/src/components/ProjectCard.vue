<template>
  <div class="projects-grid">
    <article class="project-card featured">
    <header class="project-header">
      <h2 id="project-title">{{ project.project_title }}</h2>
      <div class="project-meta">
        <span class="meta-item" id="category-display">{{ project.category_label }}</span>
        <span class="meta-item" id="phase-display">{{ project.phase_label }}</span>
      </div>
    </header>

    <p :class="{ expanded: expanded }" id="project-description">{{ shortDesc }}</p>
    <button v-if="hasLong" class="show-more-btn" id="showMoreBtn" @click="toggleExpand">{{ expanded ? t('Show less') : t('Show more') }}</button>

    <div class="actions">
      <button class="action-btn" id="copyBtn" @click="copyDesc">{{ t('Copy') }}</button>
      <button class="action-btn" id="bookmarkBtn" @click="bookmark">{{ t('Save') }}</button>
      <button @click="$emit('open-positions')">{{ t('🚀 View Open Positions') }}</button>
    </div>
  </article>
  </div>
</template>

<script>
export default {
  name:'ProjectCard',
  props:{ project: { type:Object, required:true }, currentLang:{type:String, default:'en'} },
  data(){ return { expanded:false } },
  computed:{
    fullDesc(){ return this.project.project_description || ''; },
    shortDesc(){ return this.expanded ? this.fullDesc : (this.fullDesc.slice(0,220) + (this.fullDesc.length>220? '...':'')); },
    hasLong(){ return this.fullDesc.length>220 }
  },
  methods:{
    toggleExpand(){ this.expanded = !this.expanded },
    copyDesc(){ navigator.clipboard?.writeText(this.fullDesc).then(()=> this.$emit('toast', this.t('✅ Description copied to clipboard!'))).catch(()=> this.$emit('toast', 'Copy failed')) },
    bookmark(){ this.$emit('toast', this.t('⭐ Project saved to bookmarks!')) },
    t(key){ const en = { 'Copy':'Copy','Save':'Save','Show more':'Show more','Show less':'Show less','✅ Description copied to clipboard!':'✅ Description copied to clipboard!','⭐ Project saved to bookmarks!':'⭐ Project saved to bookmarks!','🚀 View Open Positions':'🚀 View Open Positions' }; const id={ 'Copy':'Salin','Save':'Simpan','Show more':'Selengkapnya','Show less':'Lebih sedikit','✅ Description copied to clipboard!':'✅ Deskripsi disalin ke clipboard!','⭐ Project saved to bookmarks!':'⭐ Proyek disimpan ke bookmark!','🚀 View Open Positions':'🚀 Lihat Posisi Terbuka' }; return this.currentLang==='en'?en[key]||key:id[key]||key }
  }
}
</script>

<style scoped>
.projects-grid {
    display: grid;
    gap: 2rem;
    margin-bottom: 2rem;
}

.project-card.featured {
    border: 2px solid var(--accent-primary);
    position: relative;
}

.project-card.featured::before {
    content: "⭐ Featured";
    position: absolute;
    top: -12px;
    left: 2rem;
    background: var(--accent-gradient);
    color: white;
    padding: 0.5rem 1rem;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: 600;
}

.project-card {
    background: var(--bg-primary);
    border-radius: 16px;
    padding: 2.5rem;
    box-shadow: var(--shadow-light);
    margin-bottom: 2rem;
    transition: all 0.3s ease;
}
.project-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 1.5rem;
    flex-wrap: wrap;
    gap: 1rem;
}

.project-title {
    font-size: 2rem;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 0.5rem;
    line-height: 1.2;
}

.project-meta {
    display: flex;
    gap: 1.5rem;
    color: var(--text-muted);
    font-size: 0.9rem;
    margin-bottom: 1.5rem;
    flex-wrap: wrap;
}

.meta-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.actions {
    display: flex;
    gap: 0.75rem;
    flex-shrink: 0;
}

.action-btn {
    padding: 0.6rem 1rem;
    border: 2px solid var(--border-color);
    background: var(--bg-primary);
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s;
    font-size: 0.9rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: 500;
    color: var(--text-secondary);
}

.action-btn:hover {
    border-color: var(--accent-primary);
    color: var(--accent-primary);
    transform: translateY(-2px);
    background: var(--hover-bg);
}

.project-description {
    line-height: 1.7;
    color: var(--text-secondary);
    margin-bottom: 1.5rem;
}

.project-description.expanded {
    max-height: none;
}

.show-more-btn {
    color: var(--accent-primary);
    background: none;
    border: none;
    cursor: pointer;
    font-weight: 600;
    font-size: 0.9rem;
    margin-top: 0.5rem;
    padding: 0;
    transition: all 0.3s ease;
}

.show-more-btn:hover {
    text-decoration: underline;
    color: var(--accent-secondary);
}
</style>