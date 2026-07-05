<template>
  <div class="onboard">
    <img src="https://placehold.co/320x320/f5f5f5/ff4d67?text=Shopping" alt="bag" class="onboard-img">
    
    <h2 class="onboard-title">Make Payment</h2>
    <p class="onboard-text">
      Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.
    </p>

    <div class="dots">
      <span class="dot active"></span>
      <span class="dot"></span>
      <span class="dot"></span>
    </div>

    <router-link to="/onboard2" class="btn-next">Next</router-link>
  </div>
</template>

<style scoped>
.onboard {
  background: white;
  min-height: 100vh;
  padding: 60px 24px 40px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}
.onboard-img { 
  width: 320px; 
  height: 320px; 
  margin-bottom: 40px; 
}
.onboard-title { 
  font-size: 26px; 
  font-weight: 700; 
  color: #1a1a1a; 
  margin: 0; 
}
.onboard-text { 
  color: #888; 
  font-size: 15px; 
  line-height: 1.6; 
  margin: 12px 0 40px 0; 
  max-width: 320px;
}
.dots { 
  display: flex; 
  gap: 8px; 
  margin-bottom: 40px; 
}
.dot { 
  width: 8px; 
  height: 8px; 
  border-radius: 50%; 
  background: #E0E0E0; 
  transition: all 0.3s;
}
.dot.active { 
  background: #FF4D67; 
  width: 24px; 
  border-radius: 4px; 
}
.btn-next { 
  background: #FF4D67; 
  color: white; 
  padding: 16px 0; 
  width: 100%;
  max-width: 340px;
  border-radius: 12px; 
  text-decoration: none; 
  font-weight: 700; 
  font-size: 16px;
}
</style>