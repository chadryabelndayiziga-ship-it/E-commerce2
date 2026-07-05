<template>
  <div class="phone-frame">
    <div class="checkout-screen">
      <header class="header"><button @click="$router.back()">‹</button><h1>Checkout</h1></header>

      <div class="avatar-block">
        <img src="https://i.pravatar.cc/100?u=aashifa" />
        <button class="edit">✏️</button>
      </div>

      <form @submit.prevent="$router.push('/checkout/review')">
        <h2>Personal Details</h2>
        <label>Email Address</label>
        <input v-model="form.email" type="email" />
        <label>Password</label>
        <input v-model="form.pass" type="password" />
        <p class="link">Change Password</p>

        <h2>Business Address Details</h2>
        <label>Pincode</label><input v-model="form.pincode" />
        <label>Address</label><input v-model="form.address" />
        <label>City</label><input v-model="form.city" />
        <label>State</label>
        <select v-model="form.state"><option>N1 2LL,</option></select>
        <label>Country</label><input v-model="form.country" />

        <h2>Bank Account Details</h2>
        <label>Bank Account Number</label><input v-model="form.bank" />
        <label>Account Holder's Name</label><input v-model="form.name" />
        <label>IFSC Code</label><input v-model="form.ifsc" />

        <button class="save" @click="$router.push('/Checkoutreview')">next</button>
      </form>
    </div>
  </div>
</template>
<script setup>
import { reactive } from 'vue'
const form = reactive({
  email: 'aashifa@gmail.com', pass: '****', pincode: '450116', 
  address: '216 St Paul\'s Rd,', city: 'London', state: 'N1 2LL,', 
  country: 'United Kingdom', bank: '204356XXXXXXX', name: 'Abhiraj Sisodiya', ifsc: 'SBIN00428'
})
</script>
<style scoped>
.phone-frame { background: #F5F5F5; display: flex; justify-content: center; }
.checkout-screen { background: #FFF; width: 100%; max-width: 420px; padding: 24px; border-radius: 32px; }
.header { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
.header h1 { font-size: 20px; font-weight: 800; margin: 0 auto 0 0; }
.header button { background: none; border: none; font-size: 24px; }
.avatar-block { position: relative; width: 100px; margin: 0 auto 24px auto; }
.avatar-block img { width: 100px; height: 100px; border-radius: 50%; }
.edit { position: absolute; bottom: 0; right: 0; background: #00A3FF; color: white; border: none; width: 28px; height: 28px; border-radius: 50%; }
h2 { font-size: 16px; font-weight: 800; margin: 24px 0 12px 0; }
label { font-size: 13px; color: #666; display: block; margin-bottom: 6px; }
input, select { width: 100%; padding: 14px; border: 1px solid #EEE; border-radius: 12px; margin-bottom: 12px; font-size: 14px; background: #F9F9F9; }
.link { color: #FF4D67; text-align: right; font-size: 13px; font-weight: 600; margin: -4px 0 12px 0; }
.save { width: 100%; background: #FF4D67; color: white; border: none; padding: 16px; border-radius: 12px; font-weight: 800; font-size: 16px; margin-top: 16px; }
</style>