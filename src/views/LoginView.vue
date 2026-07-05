<template>
  <div class="phone-frame">
    <div class="login-screen">
      <h1 class="login-title">Welcome<br>Back!</h1>

      <form @submit.prevent="handleLogin" class="form-wrap">
        <div class="input-box">
          <span class="icon">✉️</span>
          <input type="email" placeholder="Email" v-model="email" required />
        </div>

        <div class="input-box">
          <span class="icon">🔒</span>
          <input :type="showPass ? 'text' : 'password'" placeholder="Password" v-model="password" required />
          <span class="icon eye" @click="showPass = !showPass">👁️</span>
        </div>

        <p v-if="error" class="error">{{ error }}</p>
        <div class="forgot" @click="$router.push('/forgot')">Forgot Password?</div>

        <button type="submit" class="btn-login" @click="$router.push('/Welcome')">Login</button>
      </form>

      <div class="divider">- OR Continue with -</div>
      <div class="socials">
        <div class="social-btn">G</div>
        <div class="social-btn"></div>
        <div class="social-btn">f</div>
      </div>

      <p class="signup">
        Create An Account <router-link to="/register">Sign Up</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const showPass = ref(false)
const error = ref('')
const router = useRouter()

const handleLogin = () => {
  if (email.value && password.value) {
    // 1. On "connecte" l'utilisateur. En vrai on ferait un appel API ici.
    localStorage.setItem('isLoggedIn', 'true') 
    localStorage.setItem('userEmail', email.value)
    
    // 2. On l'envoie sur Home
    router.push('/') 
  } else {
    error.value = 'Email et Password requis'
  }
}
</script>

<style scoped>
/* Même CSS que avant + 1 ligne pour l'erreur */
.phone-frame { background: #F5F5F5; min-height: 100vh; display: flex; justify-content: center; align-items: center; padding: 20px; }
.login-screen { background: #FFFFFF; width: 100%; max-width: 420px; min-height: 90vh; padding: 60px 24px 40px 24px; border-radius: 32px; box-shadow: 0 10px 40px rgba(0,0,0,0.1); font-family: system-ui, sans-serif; }
.login-title { font-size: 36px; font-weight: 800; margin: 0 0 40px 0; line-height: 1.2; color: #000; }
.form-wrap { display: flex; flex-direction: column; gap: 16px; }
.input-box { position: relative; border: 1px solid #E0E0E0; border-radius: 12px; background: #FFFFFF; display: flex; align-items: center; }
.input-box input { border: none; outline: none; padding: 16px 16px 16px 48px; font-size: 15px; width: 100%; background: transparent; }
.icon { position: absolute; left: 16px; font-size: 18px; color: #888; }
.icon.eye { left: auto; right: 16px; cursor: pointer; }
.forgot { text-align: right; color: #FF4D67; font-size: 14px; font-weight: 500; margin-top: 4px; }
.btn-login { background: #FF4D67; color: white; padding: 16px; border: none; border-radius: 12px; font-size: 16px; font-weight: 700; margin-top: 8px; cursor: pointer; }
.divider { text-align: center; color: #888; font-size: 14px; margin: 40px 0 24px 0; }
.socials { display: flex; justify-content: center; gap: 16px; }
.social-btn { width: 52px; height: 52px; border: 1px solid #FFD1D9; border-radius: 50%; background: white; display: flex; align-items: center; justify-content: center; font-size: 20px; font-weight: 700; }
.signup { text-align: center; margin-top: 32px; color: #666; font-size: 14px; }
.signup a { color: #FF4D67; font-weight: 700; text-decoration: underline; }
.error { color: red; font-size: 14px; text-align: center; margin: 0; }
</style>