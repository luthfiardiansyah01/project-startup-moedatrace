<template>
  <div class="events-box">
    <h3 class="header-title">📅 Upcoming Events</h3>

    <!-- Mini Calendar -->
    <div class="mini-calendar">
      <div class="calendar-header">
        <span>{{ currentMonthName }} {{ currentYear }}</span>
      </div>

      <div class="calendar-grid">
        <div v-for="d in daysShort" :key="d" class="day-short">{{ d }}</div>

        <div
          v-for="i in startPadding"
          :key="'pad'+i"
          class="empty"
        ></div>

        <div
          v-for="day in daysInMonth"
          :key="'day'+day"
          class="day"
          :class="{
            today: isToday(day),
            hasEvent: hasEvent(day)
          }"
        >
          {{ day }}
        </div>
      </div>
    </div>

    <!-- Events List -->
    <transition-group name="fade-up" tag="div" class="events-list">
      <div v-for="(e, i) in events" :key="i" class="event-card">
        <div class="icon-wrap">
          <div class="event-icon">🚀</div>
        </div>

        <div class="event-content">
          <div class="event-title">{{ e.title }}</div>
          <div class="event-desc">{{ e.description }}</div>
          <div class="event-date">{{ formatDate(e.date) }}</div>
          <div class="event-countdown">{{ countdown(e.date) }}</div>
        </div>
      </div>
    </transition-group>
  </div>
</template>

<script>
export default {
  name: "UpcomingEventsModern",

  props: {
    events: {
      type: Array,
      default: () => [
        { title: "Team Sync Meeting", description: "Weekly check-in", date: "2025-02-22" },
        { title: "AI Model Review", description: "Evaluate accuracy", date: "2025-02-26" },
        { title: "Sprint Deadline", description: "Development tasks due", date: "2025-03-01" }
      ]
    }
  },

  data() {
    return {
      daysShort: ["S", "M", "T", "W", "T", "F", "S"],
      today: new Date()
    };
  },

  computed: {
    currentMonth() {
      return this.today.getMonth();
    },
    currentYear() {
      return this.today.getFullYear();
    },
    currentMonthName() {
      return this.today.toLocaleString("default", { month: "long" });
    },
    daysInMonth() {
      return new Date(this.currentYear, this.currentMonth + 1, 0).getDate();
    },
    startPadding() {
      return new Date(this.currentYear, this.currentMonth, 1).getDay();
    }
  },

  methods: {
    isToday(day) {
      const d = new Date(this.currentYear, this.currentMonth, day);
      return d.toDateString() === this.today.toDateString();
    },

    hasEvent(day) {
      return this.events.some(e => {
        const d = new Date(e.date);
        return (
          d.getDate() === day &&
          d.getMonth() === this.currentMonth &&
          d.getFullYear() === this.currentYear
        );
      });
    },

    formatDate(date) {
      return new Date(date).toLocaleDateString("default", {
        month: "long",
        day: "numeric",
        year: "numeric"
      });
    },

    countdown(date) {
      const target = new Date(date);
      const diff = target - new Date();

      if (diff < 0) return "✔ Completed";

      const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
      return days === 1 ? "📌 Tomorrow" : `⏳ ${days} days left`;
    }
  }
};
</script>

<style scoped>
/* --- Modern Card Container --- */
.events-box {
  padding: 1rem;
  background: var(--bg-primary);
  border-radius: 14px;
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-medium);
}

/* --- Title --- */
.header-title {
  font-size: 1.1rem;
  font-weight: 700;
  margin-bottom: 1.2rem;
}

/* --- Mini Calendar --- */
.mini-calendar {
  background: rgba(255,255,255,0.05);
  padding: 1rem;
  border-radius: 12px;
  margin-bottom: 1.3rem;
  border: 1px solid var(--border-color);
  backdrop-filter: blur(10px);
}

.calendar-header {
  font-weight: 600;
  text-align: center;
  margin-bottom: 0.5rem;
  color: var(--text-primary);
}

.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 6px;
}

.day-short {
  text-align: center;
  font-size: 0.7rem;
  color: var(--text-muted);
}

.day,
.empty {
  text-align: center;
  padding: 6px 0;
  border-radius: 6px;
  cursor: default;
}

.day {
  background: var(--bg-secondary);
  color: var(--text-primary);
  font-size: 0.8rem;
  transition: 0.2s;
}

/* Today highlight */
.day.today {
  background: var(--accent-gradient);
  color: white;
  font-weight: 700;
  box-shadow: 0 4px 10px rgba(0,0,0,0.2);
}

/* Event highlight */
.day.hasEvent {
  border: 2px solid var(--accent-primary);
}

/* --- Event Cards --- */
.events-list {
  margin-top: 1rem;
}

.event-card {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  background: rgba(255,255,255,0.08);
  border-radius: 12px;
  margin-bottom: 1rem;
  border: 1px solid var(--border-color);
  backdrop-filter: blur(12px);
  transition: transform .2s, box-shadow .2s;
}

.event-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-big);
}

/* Icon animation */
.icon-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
}

.event-icon {
  font-size: 1.6rem;
  animation: float 2.5s ease-in-out infinite;
}

@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-4px); }
  100% { transform: translateY(0px); }
}

.event-content {
  flex: 1;
}

.event-title {
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.event-desc {
  color: var(--text-muted);
  font-size: 0.85rem;
}

.event-date {
  margin-top: 6px;
  font-size: 0.8rem;
  color: var(--accent-primary);
}

.event-countdown {
  font-size: 0.8rem;
  margin-top: 2px;
  font-weight: 600;
  color: var(--accent-primary);
}

/* Fade animation */
.fade-up-enter-active,
.fade-up-leave-active {
  transition: all 0.3s ease;
}

.fade-up-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.fade-up-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
