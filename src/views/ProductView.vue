<template>
  <div class="phone-frame">
    <div class="shop-screen">
      
      <!-- Header -->
      <header class="header">
        <div class="logo"><span class="logo-icon">🎨</span><span>Stylish</span></div>
        <img src="https://i.pravatar.cc/40?u=user" class="avatar" />
      </header>

      <!-- Search -->
      <div class="search-bar">
        <input type="text" placeholder="Search any Product..." />
        <button class="mic">🎤</button>
      </div>

      <!-- All Featured + Sort Filter -->
      <div class="tabs">
        <p class="tab-title">All Featured</p>
        <div class="filters">
          <button>Sort <span>↕️</span></button>
          <button>Filter <span>🎛️</span></button>
        </div>
      </div>

      <!-- Categories -->
      <div class="categories">
        <div v-for="c in categories" :key="c.name" class="cat">
          <img :src="c.img" />
          <p>{{ c.name }}</p>
        </div>
      </div>

      <!-- Banner 50-40% OFF -->
      <div class="banner-main">
        <div class="banner-text">
          <p class="off">50-40% OFF</p>
          <p>Now in products<br>all categories</p>
          <button>Shop Now →</button>
        </div>
        <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=400&auto=format" />
        <div class="dots"><span class="active"></span><span></span><span></span></div>
      </div>

      <!-- Deal of the Day -->
      <div class="section">
        <div class="section-head">
          <p><span>⏰</span> Deal of the Day</p>
          <button>View all →</button>
        </div>
        <p class="timer">22h 55m 20s remaining</p>
        <div class="product-list">
          <div v-for="p in dealProducts" :key="p.id" class="product-h">
            <img :src="p.img" />
            <div class="info">
              <p class="name">{{ p.name }}</p>
              <p class="desc">{{ p.desc }}</p>
              <div class="row">
                <p class="price">₹{{ p.price }}</p>
                <div class="stars">★★☆ <span>{{ p.rating }}</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Special Offers Banner -->
      <div class="banner-offer">
        <img src="https://i.imgur.com/8KmNPf6.png" class="icon-offer"/>
        <div><p class="title">Special Offers</p><p>We make sure you get the offer you need at best prices</p></div>
        <div class="side"><p>Flat and Heels</p><button>Visit now →</button></div>
      </div>

      <!-- Trending Products -->
      <div class="section">
        <div class="section-head">
          <p><span>🔥</span> Trending Products</p>
          <button @click="$router.push('/ListProduct')">View all →</button>
        </div>
        <p class="sub">Last Date 29/02/22</p>
        <div class="product-grid-3">
          <div v-for="p in trending" :key="p.id" class="product-v">
            <img :src="p.img" />
            <p class="name">{{ p.name }}</p>
            <p class="price">₹{{ p.price }} <span class="old">₹{{ p.old }}</span></p>
            <p class="off">50-60% off</p>
          </div>
        </div>
      </div>
      
      <!-- Hot Summer Sale Banner -->
      <div class="banner-sale"><img src="https://i.imgur.com/8KmNPf6.png" /></div>

      <!-- New Arrivals -->
      <div class="section">
        <div class="section-head">
          <p>New Arrivals</p>
          <button>View all →</button>
        </div>
        <p class="sub">Summer’ 25 Collections</p>
      </div>

      <!-- Sponsor -->
      <div class="section">
        <p class="sponsor-title">Sponsor</p>
        <div class="banner-sponsor">
          <p>UP TO 50% OFF</p>
          <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600" />
          <p>up to 50% Off ></p>
        </div>
      </div>

    </div>
    <BottomNav />
  </div>
</template>

<script setup>
import BottomNav from '@/components/BottomNav.vue'

const categories = [
  {name: 'Beauty', img: 'https://i.imgur.com/4M34hi2.png'},
  {name: 'Fashion', img: 'https://i.imgur.com/4M34hi2.png'},
  {name: 'Kids', img: 'https://i.imgur.com/4M34hi2.png'},
  {name: 'Mens', img: 'https://i.imgur.com/4M34hi2.png'},
  {name: 'Womens', img: 'https://i.imgur.com/4M34hi2.png'},
]
const dealProducts = [
  {id: 1, name: 'Women Printed Kurta', desc: 'Neque porro quisquam est qui...', price: '1500', rating: '4.5', img: 'https://images.unsplash.com/photo-1585486363610-2c23bc04e5e6?q=80&w=150'},
  {id: 2, name: 'HRX by Hrithik Roshan', desc: 'Neque porro quisquam est qui...', price: '2499', rating: '4.5', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=150'},
]
const trending = [
  {id: 3, name: 'IWC Schaffhausen...', price: '7650', old: '8650', img: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=150'},
  {id: 4, name: 'Labbin White...', price: '3650', old: '4650', img: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=150'},
  {id: 5, name: 'Women Handbag...', price: '1750', old: '2750', img: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=150'},
]
</script>

<style scoped>
.phone-frame { background: #F5F5F5; min-height: 100vh; display: flex; justify-content: center; align-items: center; padding: 20px; padding-bottom: 100px; }
.shop-screen { background: #FFFFFF; width: 100%; max-width: 420px; min-height: 90vh; border-radius: 32px; box-shadow: 0 10px 40px rgba(0,0,0,0.1); font-family: system-ui, sans-serif; padding: 24px; overflow-y: auto; padding-bottom: 100px; }
.header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.logo { display: flex; align-items: center; gap: 8px; font-weight: 800; font-size: 20px; }
.logo-icon { background: linear-gradient(45deg, #FF4D67, #FF9A8B); border-radius: 8px; padding: 4px; color: white; }
.avatar { width: 40px; height: 40px; border-radius: 50%; }
.search-bar { display: flex; gap: 8px; }
.search-bar input { flex: 1; padding: 14px 16px; border: 1px solid #EEE; border-radius: 12px; background: #F5F5F5; }
.mic { border: none; background: #F5F5F5; border-radius: 12px; padding: 0 14px; font-size: 18px; }
.tabs { display: flex; justify-content: space-between; align-items: center; margin-top: 20px; }
.tab-title { font-weight: 800; font-size: 18px; }
.filters button { background: #F5F5F5; border: none; padding: 8px 12px; border-radius: 8px; font-size: 13px; font-weight: 600; margin-left: 8px; }
.categories { display: flex; gap: 16px; overflow-x: auto; padding: 16px 0; -ms-overflow-style: none; scrollbar-width: none; }
.categories::-webkit-scrollbar { display: none; }
.cat { text-align: center; flex-shrink: 0; }
.cat img { width: 56px; height: 56px; border-radius: 50%; background: #F5F5F5; object-fit: cover; }
.cat p { font-size: 12px; margin-top: 4px; color: #333; }
.banner-main { background: linear-gradient(90deg, #FF6A88, #FF99AC); border-radius: 16px; padding: 20px; display: flex; justify-content: space-between; align-items: center; color: white; margin: 16px 0; position: relative; }
.banner-main .off { font-size: 24px; font-weight: 800; }
.banner-main button { background: white; color: #FF4D67; border: none; padding: 8px 12px; border-radius: 8px; font-weight: 700; margin-top: 8px; font-size: 12px; }
.banner-main img { height: 100px; }
.dots { position: absolute; bottom: 10px; left: 50%; transform: translateX(-50%); display: flex; gap: 4px; }
.dots span { width: 6px; height: 6px; border-radius: 50%; background: rgba(255,255,255,0.5); }
.dots span.active { background: white; }
.section { margin: 24px 0; }
.section-head { display: flex; justify-content: space-between; align-items: center; font-weight: 800; font-size: 16px; }
.section-head button { background: none; border: none; color: #FF4D67; font-weight: 600; font-size: 13px; }
.timer, .sub { color: #FF4D67; font-size: 12px; margin: 4px 0 12px 0; }
.product-list { display: flex; flex-direction: column; gap: 12px; }
.product-h { display: flex; gap: 12px; }
.product-h img { width: 80px; height: 80px; border-radius: 12px; object-fit: cover; }
.product-h .name { font-weight: 700; font-size: 14px; margin: 0; }
.product-h .desc { font-size: 12px; color: #666; margin: 2px 0; }
.product-h .row { display: flex; justify-content: space-between; align-items: center; }
.product-h .price { font-weight: 800; margin: 0; }
.stars { font-size: 12px; color: #FFA500; }
.stars span { color: #666; margin-left: 4px; }
.banner-offer { background: #FFF3E0; border-radius: 16px; padding: 12px; display: flex; align-items: center; gap: 12px; margin: 16px 0; }
.icon-offer { width: 40px; height: 40px; }
.banner-offer .title { font-weight: 800; margin: 0; }
.banner-offer p { font-size: 12px; color: #666; margin: 2px 0 0 0; }
.side { margin-left: auto; text-align: right; }
.side p { font-weight: 700; }
.side button { background: #FF4D67; color: white; border: none; padding: 6px 10px; border-radius: 8px; font-size: 12px; margin-top: 4px; }
.product-grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.product-v img { width: 100%; height: 100px; border-radius: 12px; object-fit: cover; }
.product-v .name { font-size: 12px; font-weight: 600; margin: 4px 0 0 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.product-v .price { font-size: 14px; font-weight: 800; margin: 2px 0; }
.product-v .old { font-size: 12px; color: #999; text-decoration: line-through; margin-left: 4px; }
.product-v .off { font-size: 11px; color: #FF4D67; margin: 0; }
.banner-sale img { width: 100%; border-radius: 16px; margin: 16px 0; }
.sponsor-title { text-align: center; font-weight: 700; color: #666; margin-bottom: 8px; }
.banner-sponsor { background: #F5F5F5; border-radius: 16px; padding: 16px; text-align: center; }
.banner-sponsor p:first-child { font-weight: 800; font-size: 20px; }
.banner-sponsor img { width: 100%; height: 120px; object-fit: cover; border-radius: 12px; margin: 8px 0; }
</style>