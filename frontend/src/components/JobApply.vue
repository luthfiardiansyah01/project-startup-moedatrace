<template>
  <div class="modal" v-if="show" @click.self="$emit('close')">
    <div class="modal-content">
      <header>
        <h3>{{ t('🚀 Open Positions') }}</h3>
        <button class="close" @click="$emit('close')">✕</button>
      </header>

      <div class="positions">
        <slot name="positions">
          <p>No positions defined.</p>
        </slot>
      </div>

      <div class="uploads">
        <label>
          <span>{{ t('Upload Resume') }}</span>
          <input type="file" @change="onUpload" />
        </label>
      </div>

      <footer>
        <button @click="$emit('close')">{{ t('Close') }}</button>
      </footer>
    </div>
  </div>
</template>

<script>
export default{
  name:'JobApply',
  props:{ show:{type:Boolean, default:false}, currentLang:{type:String, default:'en'} },
  methods:{
    onUpload(e){ if(e.target.files && e.target.files.length){ this.$emit('toast', this.t('📄 Resume uploaded successfully!')); this.$emit('upload', e.target.files[0]); } },
    t(key){ const en={ '🚀 Open Positions':'🚀 Open Positions','Upload Resume':'Upload Resume','📄 Resume uploaded successfully!':'📄 Resume uploaded successfully!','Close':'Close' }; const id={ '🚀 Open Positions':'🚀 Posisi Terbuka','Upload Resume':'Unggah Resume','📄 Resume uploaded successfully!':'📄 Resume berhasil diunggah!','Close':'Tutup' }; return this.currentLang==='en'?en[key]||key:id[key]||key }
  }
}
</script>

<style scoped>
.modal{ position:fixed; inset:0; display:flex; align-items:center; justify-content:center; background:rgba(0,0,0,0.35) }
.modal-content{ background:#fff; padding:16px; border-radius:8px; width:90%; max-width:640px }
.modal-content header{ display:flex; justify-content:space-between; align-items:center }
</style>