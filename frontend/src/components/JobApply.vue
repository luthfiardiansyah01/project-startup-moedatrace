<template>
  <div v-if="show" class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-card">
      <button
        v-if="activePosition"
        class="back-btn"
        @click="$emit('back')"
      >
        ← Back
      </button>
      <h2 class="modal-title">
        {{ activePosition ? activePosition.title : "All Open Positions" }}
      </h2>

      <!-- SINGLE POSITION -->
      <div v-if="activePosition">
        <p class="desc">{{ activePosition.full }}</p>

        <ul class="list">
          <li v-for="(req, i) in activePosition.requirements" :key="i">
            ✔ {{ req }}
          </li>
        </ul>
      </div>

      <!-- ALL POSITIONS -->
      <div v-else>
        <div
          v-for="(pos, i) in positions"
          :key="i"
          class="all-position-item"
        >
          <div class="pos-header">
            <h4>{{ pos.title }}</h4>
            <span class="pos-tag">{{ pos.short }}</span>
          </div>

          <div class="pos-actions">
            
            <button
              class="btn-outline"
              @click="$emit('view-detail', pos)"
            >
              View Detail
            </button>

            <button
              class="btn-primary"
              @click="$emit('apply-position', pos)"
            >
              Apply
            </button>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script>
export default {
  name: "JobApply",
  props: {
    show: Boolean,
    activePosition: Object,
    positions: Array
  }
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

.modal-card {
  background: var(--bg-primary);
  color: var(--text-primary);
  width: 90%;
  max-width: 560px;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: var(--shadow-large);
  animation: scaleIn 0.25s ease;
}

.modal-title {
  font-size: 1.4rem;
  margin-bottom: 1rem;
}

.back-btn {
  background: transparent;
  border: none;
  color: var(--text-primary);
  font-weight: 600;
  cursor: pointer;
}

.back-btn:hover {
  text-decoration: underline;
}

.desc {
  margin-bottom: 1rem;
}

.list {
  list-style: none;
  padding: 0;
}

.all-position-item {
  background: var(--card-bg);
  padding: 0.75rem;
  border-radius: 10px;
  margin-bottom: 0.75rem;
}

.all-position-item {
  background: var(--card-bg);
  padding: 1rem;
  border-radius: 14px;
  margin-bottom: 1rem;
}

.pos-header h4 {
  margin: 0;
  font-size: 1.05rem;
}

.pos-tag {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.pos-actions {
  display: flex;
  gap: 0.75rem;
  margin-top: 0.75rem;
}

.btn-outline {
  flex: 1;
  background: transparent;
  border: 1px solid var(--border-color);
  color: var(--text-primary);
  padding: 0.5rem;
  border-radius: 8px;
  cursor: pointer;
}

.btn-outline:hover {
  background: var(--card-hover);
}

.btn-primary {
  flex: 1;
  background: var(--accent-gradient);
  border: none;
  color: white;
  padding: 0.5rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}


@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.92);
  }
}
</style>
