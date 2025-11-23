<template>
  <div class="profile-card">
    <div class="avatar">{{ initials(name) }}</div>
    <h4>{{ name }}</h4>
    <p>{{ role }}</p>
    <button class="edit-profile-btn" @click="$emit('toast', t('✏️ Profile editing coming soon!'))">{{ t('Edit Profile') }}</button>
  </div>
</template>

<script>
export default{
  name:'Profile',
  props:{ name:{type:String, default:'User'}, role:{type:String, default:'Member'}, currentLang:{type:String, default:'en'} },
  methods:{ initials(n){ return (n||'U').split(' ').map(x=>x[0]).join('').toUpperCase() }, t(key){ const en={ 'Edit Profile':'Edit Profile','✏️ Profile editing coming soon!':'✏️ Profile editing coming soon!' }; const id={ 'Edit Profile':'Edit Profil','✏️ Profile editing coming soon!':'✏️ Edit profil segera hadir!' }; return this.currentLang==='en'?en[key]||key:id[key]||key } }
}
</script>

<style scoped>
.profile-card{ padding:12px; border:1px solid #eee; border-radius:8px; text-align:center }
.avatar{ width:64px; height:64px; margin:0 auto; background:#4a6cff; color:#fff; border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:700 }
</style>