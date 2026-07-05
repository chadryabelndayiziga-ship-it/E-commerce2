<template>
  <div class="h-screen p-6 flex-col">
    <button @click="$router.back()" class="text-2xl mb-8">←</button>
    
    <h1 class="text-3xl font-bold mb-8">Create Account</h1>
    
    <div class="space-y-4">
      <input type="text" v-model="name" placeholder="Name" class="input-field" />
      <input type="email" v-model="email" placeholder="Email" class="input-field" />
      <div class="relative">
        <input :type="showPass ? 'text' : 'password'" v-model="password" placeholder="Password" class="input-field pr-12" />
        <button @click="showPass = !showPass" class="absolute right-4 top-3.5 text-gray-400">
          {{ showPass ? '👁️' : '🙈' }}
        </button>
      </div>
    </div>

    <button @click="handleSignup" class="btn-primary mt-8">Sign Up</button>

    <p class="text-center mt-auto mb-4 text-sm">
      Already have an account ? 
      <router-link to="/login" class="text-[var(--primary)] font-semibold">Login</router-link>
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from './composables/useAuth'

const name = ref('')
const email = ref('')
const password = ref('')
const showPass = ref(false)
const { login } = useAuth()
const router = useRouter()

const handleSignup = () => {
  if(name.value && email.value && password.value) {
    login(email.value) // Pour l'instant on "connecte" direct après signup
    router.push('/home') 
  } else {
    alert('Remplis tous les champs')
  }
}
</script>