<template>
  <div class="phone-frame">
    <div class="login-screen">
      <h1 class="login-title">Create<br>Account</h1>

      <div class="form-wrap">
        <div class="input-box">
          <span class="icon">👤</span>
          <input type="text" placeholder="Full Name" />
        </div>

        <div class="input-box">
          <span class="icon">✉️</span>
          <input type="email" placeholder="Email" />
        </div>

        <div class="input-box">
          <span class="icon">🔒</span>
          <input :type="showPass ? 'text' : 'password'" placeholder="Password" />
          <span class="icon eye" @click="showPass = !showPass">👁️</span>
        </div>
        
        <div class="input-box">
          <span class="icon">🔒</span>
          <input :type="showPass ? 'text' : 'password'" placeholder="Confirm Password" />
        </div>

        <button class="btn-login">Sign Up</button>
      </div>

      <div class="divider">- OR Continue with -</div>

      <div class="socials">
        <div class="social-btn">G</div>
        <div class="social-btn"></div>
        <div class="social-btn">f</div>
      </div>

      <p class="signup">
        Already Have An Account? <router-link to="/login">Login</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const showPass = ref(false)
</script>

<style scoped>
/* C'est EXACTEMENT le même CSS que LoginView. On copie colle */
.phone-frame { background: #F5F5F5; min-height: 100vh; display: flex; justify-content: center; align-items: center; padding: 20px; }
.login-screen { background: #FFFFFF; width: 100%; max-width: 420px; min-height: 90vh; padding: 60px 24px 40px 24px; border-radius: 32px; box-shadow: 0 10px 40px rgba(0,0,0,0.1); font-family: system-ui, sans-serif; }
.login-title { font-size: 36px; font-weight: 800; margin: 0 0 40px 0; line-height: 1.2; color: #000; }
.form-wrap { display: flex; flex-direction: column; gap: 16px; }
.input-box { position: relative; border: 1px solid #E0E0E0; border-radius: 12px; background: #FFFFFF; display: flex; align-items: center; }
.input-box input { border: none; outline: none; padding: 16px 16px 16px 48px; font-size: 15px; width: 100%; background: transparent; }
.input-box input::placeholder { color: #A0A0A0; }
.icon { position: absolute; left: 16px; font-size: 18px; color: #888; pointer-events: none; }
.icon.eye { left: auto; right: 16px; cursor: pointer; pointer-events: all; }
.btn-login { background: #FF4D67; color: white; padding: 16px; border: none; border-radius: 12px; font-size: 16px; font-weight: 700; margin-top: 24px; cursor: pointer; }
.divider { text-align: center; color: #888; font-size: 14px; margin: 40px 0 24px 0; }
.socials { display: flex; justify-content: center; gap: 16px; }
.social-btn { width: 52px; height: 52px; border: 1px solid #FFD1D9; border-radius: 50%; background: white; display: flex; align-items: center; justify-content: center; font-size: 20px; font-weight: 700; }
.social-btn:nth-child(1) { color: #DB4437; }
.social-btn:nth-child(2) { color: black; }
.social-btn:nth-child(3) { color: #1877F2; }
.signup { text-align: center; margin-top: 32px; color: #666; font-size: 14px; }
.signup a { color: #FF4D67; font-weight: 700; text-decoration: underline; }
</style>