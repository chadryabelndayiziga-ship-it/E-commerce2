<template>
  <div class="welcome-screen">
    <div class="overlay"></div>
    
    <div class="content">
      <h1 class="title">You want<br>Authentic, here<br>you go!</h1>
      <p class="subtitle">Find it here, buy it now!</p>
      
      <router-link to="/Product" class="btn-main">Get Started</router-link>
    </div>
  </div>
</template>

<script setup>
// Rien pour l’instant
</script>

<style scoped>
.welcome-screen {
  width: 100%;
  max-width: 420px;
  min-height: 100vh;
  margin: 0 auto;
  background-image: url('https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2071&auto=format&fit=crop');
  background-size: cover;
  background-position: center;
  position: relative;
  display: flex;
  align-items: flex-end;
  padding: 24px;
  font-family: system-ui, sans-serif;
  border-radius: 32px;
  overflow: hidden;
}

.overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.1) 50%);
}

.content {
  position: relative;
  z-index: 2;
  width: 100%;
  color: white;
  padding-bottom: 20px;
}

.title {
  font-size: 36px;
  font-weight: 800;
  line-height: 1.2;
  margin: 0 0 8px 0;
}

.subtitle {
  font-size: 15px;
  opacity: 0.8;
  margin: 0 0 24px 0;
}

.btn-main {
  display: block;
  text-align: center;
  text-decoration: none;
  background: #FF4D67;
  color: white;
  padding: 16px;
  width: 100%;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
}
</style>