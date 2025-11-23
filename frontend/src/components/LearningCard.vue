<template>
  <div class="learning-card">
    <h3>{{ item.title }}</h3>
    <p>{{ item.summary }}</p>
    <button class="enroll" @click="$emit('toast', t('🚀 Course enrollment coming soon!'))">{{ t('Enroll') }}</button>
  </div>
</template>

<script>
export default{
  name:'LearningCard',
  props:{ item:{type:Object, required:true}, currentLang:{type:String, default:'en'} },
  methods:{
    t(key){ const en={ 'Enroll':'Enroll','🚀 Course enrollment coming soon!':'🚀 Course enrollment coming soon!' }; const id={ 'Enroll':'Daftar','🚀 Course enrollment coming soon!':'🚀 Pendaftaran kursus segera hadir!' }; return this.currentLang==='en'?en[key]||key:id[key]||key }
  }
}
</script>

<style scoped>
.learning-card{ padding:12px; border:1px solid #eee; border-radius:8px }
.enroll{ margin-top:8px }
</style>