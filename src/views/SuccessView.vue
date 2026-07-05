<template>
  <div class="phone-frame">
    <div class="checkout-screen" :class="{dim: showSuccess}">
      <header class="header"><button @click="$router.back()">‹</button><h1>Checkout</h1></header>

      <div class="summary">
        <div class="row"><p>Order</p><p>₹ 7,000</p></div>
        <div class="row"><p>Shipping</p><p>₹ 30</p></div>
        <div class="row total"><p>Total</p><p>₹ 7,030</p></div>
      </div>

      <h2>Payment</h2>
      <div v-for="p in methods" :key="p.id" class="pay-method" :class="{active: selected === p.id}" @click="selected = p.id">
        <img :src="p.logo" />
        <p>****{{p.last4}}</p>
      </div>

      <button class="continue" @click="showSuccess = true">Continue</button>
    </div>
    <BottomNav />

    <!-- SUCCESS MODAL -->
    <div v-if="showSuccess" class="modal-overlay" @click="goHome">
      <div class="modal-box" @click.stop>
        <div class="check-icon">✓</div>
        <p>Payment done successfully.</p>
      </div>
    </div>

  </div>
</template>
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import BottomNav from '@/components/BottomNav.vue'

const router = useRouter()
const showSuccess = ref(false)
const selected = ref(1)
const methods = [
  {id:1, logo:'https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg', last4:'2109'},
  {id:2, logo:'https://upload.wikimedia.org/wikipedia/commons/b5/PayPal.svg', last4:'2109'},
  {id:3, logo:'https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png', last4:'2109'},
  {id:4, logo:'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg', last4:'2109'},
]

const goHome = () => {
  showSuccess.value = false
  router.push('/home') // Après 2s on renvoie Home
  setTimeout(() => router.push('/home'), 2000)
}
</script>
<style scoped>
.phone-frame { background: #F5F5F5; display: flex; justify-content: center; padding-bottom: 100px; position: relative; }
.checkout-screen { background: #FFF; width: 100%; max-width: 420px; padding: 24px; border-radius: 32px; transition: filter 0.3s; }
.checkout-screen.dim { filter: brightness(0.4); pointer-events: none; } /* Effet gris derrière */
.header { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
.header h1 { font-size: 20px; font-weight: 800; margin: 0 auto 0 0; }
.header button { background: none; border: none; font-size: 24px; }
.summary { border-bottom: 1px solid #EEE; padding-bottom: 16px; margin-bottom: 16px; }
.row { display: flex; justify-content: space-between; color: #666; margin-bottom: 8px; }
.total { font-weight: 800; color: #000; font-size: 16px; }
h2 { font-size: 16px; font-weight: 800; margin: 16px 0; }
.pay-method { display: flex; align-items: center; gap: 12px; background: #F5F5F5; padding: 16px; border-radius: 12px; margin-bottom: 12px; border: 2px solid transparent; }
.pay-method.active { border-color: #FF4D67; background: #FFF0F0; }
.pay-method img { height: 20px; }
.continue { width: 100%; background: #FF4D67; color: white; border: none; padding: 16px; border-radius: 12px; font-weight: 800; font-size: 16px; margin-top: 24px; }

/* MODAL CSS */
.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.4); display: flex; align-items: center; justify-content: center; z-index: 100; }
.modal-box { background: white; border-radius: 16px; padding: 32px 24px; text-align: center; width: 80%; max-width: 320px; }
.check-icon { 
  width: 80px; height: 80px; border-radius: 50%; 
  background: #FF4D67; color: white; font-size: 40px; 
  display: flex; align-items: center; justify-content: center; 
  margin: 0 auto 16px auto; 
  clip-path: path('M50 0C61.6 0 73 4.2 81.2 12.4C89.4 20.6 93.6 32 93.6 43.6C93.6 55.2 89.4 66.6 81.2 74.8C73 83 61.6 87.2 50 87.2C38.4 87.2 27 83 18.8 74.8C10.6 66.6 6.4 55.2 6.4 43.6C6.4 32 10.6 20.6 18.8 12.4C27 4.2 38.4 0 50 0Z'); /* Forme blob rose */
}
.modal-box p { font-weight: 600; font-size: 16px; margin: 0; }
</style>