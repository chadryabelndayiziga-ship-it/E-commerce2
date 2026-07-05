<template>
  <div class="h-screen flex-col bg-gray-50 pb-20">
    <!-- Header -->
    <div class="p-6 flex justify-between items-center">
      <h1 class="text-2xl font-bold">Hello, <span class="text-[var(--primary)]">{{ user.email.split('@')[0] }}</span></h1>
      <button @click="handleLogout" class="text-2xl">🚪</button>
    </div>

    <!-- Search -->
    <div class="px-6">
      <input type="text" placeholder="Search clothes..." class="input-field!bg-gray-100" />
    </div>

    <!-- Categories -->
    <div class="p-6">
      <h2 class="font-semibold mb-3">Categories</h2>
      <div class="flex gap-3 overflow-x-auto">
        <div v-for="cat in ['T-Shirt', 'Dress', 'Pants']" :key="cat"
             class="px-4 py-2 bg-white rounded-xl shadow-sm text-sm font-semibold">
          {{ cat }}
        </div>
      </div>
    </div>

    <!-- Products Grid -->
    <div class="px-6 grid-cols-2 gap-4 flex-1 overflow-y-auto">
      <div v-for="i in 4" :key="i" @click="$router.push('/product')" class="bg-white rounded-2xl p-3 shadow-sm cursor-pointer">
        <div class="w-full h-32 bg-gray-200 rounded-xl mb-2"></div>
        <p class="font-semibold text-sm">Product {{ i }}</p>
        <p class="text-[var(--primary)] font-bold">$29.99</p>
      </div>
    </div>

    <!-- Bottom Nav -->
    <div class="fixed bottom-0 left-0 right-0 h-20 bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.05)] flex justify-around items-center">
      <router-link to="/home" class="text-[var(--primary)] text-2xl">🏠</router-link>
      <router-link to="/cart" class="text-gray-400 text-2xl">🛒</router-link>
      <router-link to="/profile" class="text-gray-400 text-2xl">👤</router-link>
    </div>
  </div>
</template>

<script setup>
import { useAuth } from './composables/useAuth'
import { useRouter } from 'vue-router'

const { user, logout: authLogout } = useAuth() // <- alias ici
const router = useRouter()

const handleLogout = () => { // <- nouveau nom ici
  authLogout() // <- on appelle le vrai logout du composable
  router.push('/login')
}
</script>