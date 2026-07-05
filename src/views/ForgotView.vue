<template>
  <div class="phone-frame">
    <div class="auth-screen">
      <h1 class="auth-title">Forgot<br>Password?</h1>
      <p class="auth-subtitle">Don't worry it happens. Please enter the email address linked with your account.</p>

      <form @submit.prevent="sendReset" class="form-wrap">
        <div class="input-box">
          <span class="icon">✉️</span>
          <input type="email" placeholder="Email" v-model="email" required />
        </div>

        <button type="submit" class="btn-main">Send Code</button>
      </form>

      <p class="back-link">
        Remember Password? <router-link to="/login">Login</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const email = ref('')
const router = useRouter()

const sendReset = () => {
  if(email.value) {
    // En vrai: appel API pour envoyer OTP
    // Pour le test: on simule et on va sur Success
    localStorage.setItem('resetEmail', email.value)
    router.push('/success') 
  }
}
</script>

<style scoped>
.phone-frame { background: #F5F5F5; min-height: 100vh; display: flex; justify-content: center; align-items: center; padding: 20px; }
.auth-screen { background: #FFFFFF; width: 100%; max-width: 420px; min-height: 90vh; padding: 60px 24px 40px 24px; border-radius: 32px; box-shadow: 0 10px 40px rgba(0,0,0,0.1); font-family: system-ui, sans-serif; }
.auth-title { font-size: 36px; font-weight: 800; margin: 0 0 12px 0; line-height: 1.2; color: #000; }
.auth-subtitle { color: #666; font-size: 15px; line-height: 1.5; margin-bottom: 32px; }
.form-wrap { display: flex; flex-direction: column; gap: 16px; }
.input-box { position: relative; border: 1px solid #E0E0E0; border-radius: 12px; background: #FFFFFF; display: flex; align-items: center; }
.input-box input { border: none; outline: none; padding: 16px 16px 16px 48px; font-size: 15px; width: 100%; background: transparent; }
.icon { position: absolute; left: 16px; font-size: 18px; color: #888; }
.btn-main { background: #FF4D67; color: white; padding: 16px; border: none; border-radius: 12px; font-size: 16px; font-weight: 700; margin-top: 8px; cursor: pointer; }
.back-link { text-align: center; margin-top: 32px; color: #666; font-size: 14px; }
.back-link a { color: #FF4D67; font-weight: 700; text-decoration: underline; }
</style>