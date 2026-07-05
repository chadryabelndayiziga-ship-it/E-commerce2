<template>
  <nav class="bottom-nav">
    <RouterLink to="/home" class="nav-item" active-class="active">
      <span>🏠</span>
      <p>Home</p>
    </RouterLink>
    <RouterLink to="/wishlist" class="nav-item" active-class="active">
      <span>❤️</span>
      <p>Wishlist</p>
    </RouterLink>
    <RouterLink to="/cart" class="nav-item" active-class="active">
      <span @click="$router.push('/cart')">🛒</span>
      <p>Cart</p>
    </RouterLink>
    <RouterLink to="/search" class="nav-item" active-class="active">
      <span>🔍</span>
      <p>Search</p>
    </RouterLink>
    <RouterLink to="/checkout" class="nav-item" active-class="active">
      <span>👤</span>
      <p>Setting</p>
    </RouterLink>
  </nav>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

<style scoped>
.bottom-nav {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 420px;
  height: 70px;
  background: #FFFFFF;
  border-radius: 20px;
  box-shadow: 0 -4px 20px rgba(0,0,0,0.08);
  display: flex;
  justify-content: space-around;
  align-items: center;
  z-index: 100;
}
.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  text-decoration: none;
  color: #888;
  font-size: 11px;
  font-weight: 600;
}
.nav-item span { font-size: 22px; }
.nav-item.active { color: #FF4D67; } /* Rose comme sur ta maquette */
</style>