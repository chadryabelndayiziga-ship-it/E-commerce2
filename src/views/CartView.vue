<template>
  <div class="phone-frame">
    <div class="cart-screen">
      
      <!-- Header -->
      <header class="header">
        <button @click="$router.back()">‹</button>
        <h1>My Cart</h1>
        <button>🗑️</button>
      </header>

      <!-- Cart Items -->
      <div v-if="cart.length > 0" class="cart-list">
        <div v-for="(item, index) in cart" :key="index" class="cart-item">
          <img :src="item.image" />
          <div class="info">
            <p class="name">{{ item.name }}</p>
            <p class="size">Size: {{ item.size }}UK</p>
            <p class="price">₹{{ item.price }}</p>
          </div>
          <div class="qty">
            <button @click="decrease(index)">-</button>
            <span>{{ item.qty }}</span>
            <button @click="increase(index)">+</button>
          </div>
          <button class="delete" @click="remove(index)">×</button>
        </div>
      </div>

      <div v-else class="empty">
        <p>🛒 Your cart is empty</p>
        <button @click="$router.push('/home')">Shop Now</button>
      </div>

      <!-- Summary -->
      <div v-if="cart.length > 0" class="summary">
        <div class="row">
          <p>Subtotal</p>
          <p>₹{{ subtotal }}</p>
        </div>
        <div class="row">
          <p>Delivery</p>
          <p>Free</p>
        </div>
        <div class="row total">
          <p>Total</p>
          <p>₹{{ subtotal }}</p>
        </div>
        <button class="checkout">Proceed to Checkout</button>
      </div>

    </div>
    <BottomNav />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import BottomNav from '@/components/BottomNav.vue'

// Simule un cart avec localStorage. On prend l'item de la page produit
const cart = ref(JSON.parse(localStorage.getItem('cart') || '[{"id":1,"name":"Nike Sneakers","size":7,"price":1500,"qty":1,"image":"https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=200"}]'))

const increase = (i) => cart.value[i].qty++
const decrease = (i) => { if(cart.value[i].qty > 1) cart.value[i].qty-- }
const remove = (i) => cart.value.splice(i, 1)

const subtotal = computed(() => {
  return cart.value.reduce((sum, item) => sum + item.price * item.qty, 0)
})
</script>

<style scoped>
.phone-frame { background: #F5F5F5; display: flex; justify-content: center; padding: 20px; padding-bottom: 100px; }
.cart-screen { background: #FFFFFF; width: 100%; max-width: 420px; min-height: 90vh; border-radius: 32px; padding: 24px; padding-bottom: 120px; }
.header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
.header h1 { font-size: 20px; font-weight: 800; margin: 0; }
.header button { background: none; border: none; font-size: 24px; }
.cart-list { display: flex; flex-direction: column; gap: 16px; }
.cart-item { display: flex; align-items: center; gap: 12px; background: #F9F9F9; padding: 12px; border-radius: 16px; position: relative; }
.cart-item img { width: 80px; height: 80px; border-radius: 12px; object-fit: cover; }
.info { flex: 1; }
.info.name { font-weight: 700; margin: 0; }
.info.size { font-size: 12px; color: #666; margin: 2px 0; }
.info.price { font-weight: 800; margin: 0; }
.qty { display: flex; align-items: center; gap: 8px; background: white; border-radius: 8px; padding: 4px; }
.qty button { border: none; background: #F5F5F5; width: 24px; height: 24px; border-radius: 6px; font-weight: 700; }
.delete { position: absolute; top: 8px; right: 8px; background: none; border: none; font-size: 20px; color: #999; }
.empty { text-align: center; padding: 60px 0; }
.empty p { font-size: 18px; color: #666; }
.empty button { background: #FF4D67; color: white; border: none; padding: 12px 24px; border-radius: 12px; font-weight: 700; margin-top: 12px; }
.summary { margin-top: 24px; border-top: 1px solid #EEE; padding-top: 16px; }
.summary.row { display: flex; justify-content: space-between; margin-bottom: 12px; color: #666; }
.summary.total { font-weight: 800; font-size: 18px; color: #000; border-top: 1px dashed #EEE; padding-top: 12px; }
.checkout { width: 100%; background: #FF4D67; color: white; border: none; padding: 16px; border-radius: 12px; font-weight: 800; font-size: 16px; margin-top: 8px; }
</style>