<template>
  <div class="community-card">
    <h3>{{ title }}</h3>
    <p>{{ description }}</p>
    <div class="actions">
      <button class="join" @click="$emit('toast', t('🎯 Feature launching soon!'))">{{ t('Join') }}</button>
      <button class="explore" @click="$emit('navigate','community')">{{ t('Explore') }}</button>
    </div>
  </div>
</template>

<script>
export default{
  name:'CommunityCard',
  props:{ title:{type:String, default:'Community'}, description:{type:String, default:''}, currentLang:{type:String, default:'en'} },
  methods:{ t(key){ const en={ Join:'Join', Explore:'Explore','🎯 Feature launching soon!':'🎯 Feature launching soon!' }; const id={ Join:'Gabung', Explore:'Jelajahi','🎯 Feature launching soon!':'🎯 Fitur akan segera diluncurkan!' }; return this.currentLang==='en'?en[key]||key:id[key]||key } }
}
</script>

<style scoped>
.community-card{ padding:12px; border:1px solid #eee; border-radius:8px }
.actions{ margin-top:8px; display:flex; gap:8px }
</style>