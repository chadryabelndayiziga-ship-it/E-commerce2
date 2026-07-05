<template>
  <div class="phone-frame">
    <div class="list-screen">
      
      <!-- Header -->
      <header class="header">
        <div class="logo"><span class="logo-icon">🎨</span><span>Stylish</span></div>
        <img src="https://i.pravatar.cc/40?u=user" class="avatar" />
      </header>

      <!-- Search -->
      <div class="search-bar">
        <input type="text" placeholder="Search any Product..." v-model="search" />
        <button class="mic">🎤</button>
      </div>

      <!-- 52,082+ Items + Sort Filter -->
      <div class="stats-bar">
        <p><strong>52,082+</strong> Items</p>
        <div class="filters">
          <button @click="sort = sort === 'asc' ? 'desc' : 'asc'">Sort <span>↕️</span></button>
          <button>Filter <span>▼</span></button>
        </div>
      </div>

      <!-- Grille 2 Colonnes -->
      <div class="product-grid">
        <div v-for="p in filteredProducts" :key="p.id" class="product-card" @click="$router.push('/product/${p.id}')">
          <img :src="p.image" />
          <p class="name">{{ p.name }}</p>
          <p class="desc">{{ p.desc }}</p>
          <div class="price-row">
            <p class="price">₹{{ p.price }}</p>
            <p class="rating">⭐ {{ p.rating }} <span>({{ p.reviews }})</span></p>
          </div>
        </div>
      </div>

    </div>
    <BottomNav />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import BottomNav from '@/components/BottomNav.vue'

const search = ref('')
const sort = ref('asc')

const products = ref([
  { id: 1, name: 'Black Winter...', desc: 'Autumn And Winter Casual...', price: '2499', rating: '4.5', reviews: '569', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=400' },
  { id: 2, name: 'Mens Starry', desc: 'Mens Starry Sky Printed Shirt...', price: '399', rating: '4.4', reviews: '1.2k', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=400' },
  { id: 3, name: 'Black Dress', desc: 'Sexy Chain Shorts Lace...', price: '2000', rating: '4.6', reviews: '3.2k', image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=400' },
  { id: 4, name: 'Pink Embroide..', desc: 'Embroidered Tassel Max...', price: '1900', rating: '4.3', reviews: '467' , image: 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?q=80&w=400'},
  { id: 5, name: 'Flare Dress', desc: 'Antheaa Black & Rust Orange...', price: '1899', rating: '4.5', reviews: '1.5k', image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=400' },
  { id: 6, name: 'denim dress', desc: 'Blue cotton denim dress...', price: '2999', rating: '4.2', reviews: '273', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=400' },
  { id: 7, name: 'Jordan Stay', desc: 'The classic Air Jordan 12...', price: '14999', rating: '4.8', reviews: '9.2k', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=400' },
  { id: 8, name: 'Realme 7', desc: '6 GB RAM | 128 GB ROM...', price: '14999', rating: '4.5', reviews: '5.4k', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=400' },
])

const filteredProducts = computed(() => {
  let list = products.value.filter(p => p.name.toLowerCase().includes(search.value.toLowerCase()))
  return list.sort((a, b) => sort.value === 'asc' ? Number(a.price) - Number(b.price) : Number(b.price) - Number(a.price))
})
</script>

<style scoped>
.phone-frame { background: #F5F5F5; min-height: 100vh; display: flex; justify-content: center; align-items: center; padding: 20px; padding-bottom: 100px; }
.list-screen { background: #FFFFFF; width: 100%; max-width: 420px; min-height: 90vh; border-radius: 32px; box-shadow: 0 10px 40px rgba(0,0,0,0.1); font-family: system-ui, sans-serif; padding: 24px; overflow-y: auto; padding-bottom: 100px; }
.header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.logo { display: flex; align-items: center; gap: 8px; font-weight: 800; font-size: 20px; }
.logo-icon { background: linear-gradient(45deg, #FF4D67, #FF9A8B); border-radius: 8px; padding: 4px; color: white; }
.avatar { width: 40px; height: 40px; border-radius: 50%; }
.search-bar { display: flex; gap: 8px; }
.search-bar input { flex: 1; padding: 14px 16px; border: 1px solid #EEE; border-radius: 12px; background: #F5F5F5; font-size: 14px; }
.mic { border: none; background: #F5F5F5; border-radius: 12px; padding: 0 14px; font-size: 18px; }
.stats-bar { display: flex; justify-content: space-between; align-items: center; margin: 16px 0; }
.stats-bar p { margin: 0; font-size: 14px; }
.filters { display: flex; gap: 8px; }
.filters button { background: #F5F5F5; border: none; padding: 8px 12px; border-radius: 8px; font-size: 13px; font-weight: 600; }
.product-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.product-card { cursor: pointer; }
.product-card img { width: 100%; aspect-ratio: 1/1; object-fit: cover; border-radius: 16px; margin-bottom: 8px; }
.name { font-weight: 700; font-size: 14px; margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.desc { color: #666; font-size: 12px; margin: 2px 0 6px 0; height: 30px; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.price-row { display: flex; justify-content: space-between; align-items: center; }
.price { font-weight: 800; font-size: 14px; margin: 0; }
.rating { font-size: 12px; color: #666; margin: 0; }
.rating span { color: #999; }
</style>