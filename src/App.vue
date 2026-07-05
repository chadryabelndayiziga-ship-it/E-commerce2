<template>
  <div v-if="showSplash" class="splash">
    <div class="brand">
      <img
        src="@/assets/logo.jpeg"
        alt="Stylish Logo"
        class="splash-logo"
      />
      <h1 class="splash-text">Stylish</h1>
    </div>
  </div>

  <RouterView v-else />
</template>

<script setup>
import { ref, onMounted } from 'vue'
const showSplash = ref(true)
onMounted(() => {
  setTimeout(() => { showSplash.value = false }, 2000) // 2 secondes
})
</script>
<style scoped>
*{
  margin:0;
  padding:0;
  box-sizing:border-box;
}

body{
  font-family: Arial, sans-serif;
}

.splash{
  width:100%;
  height:100vh;
  background:#fff;

  display:flex;
  justify-content:center;
  align-items:center;
}

.brand{
  display:flex;
  align-items:center;
  gap:12px;
}

.splash-logo{
  width:95px;
  height:95px;
  object-fit:contain;
}

.splash-text{
  margin:0;
  color:#FF3D5A;
  font-size:34px;
  font-weight:700;
  font-family:Georgia, "Times New Roman", serif;
}
</style>