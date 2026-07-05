<template>
  <div class="phone-frame">
    <div class="checkout-screen">
      <header class="header"><button @click="$router.back()">‹</button><h1>Checkout</h1></header>
      
      <div class="address-block">
        <p class="title">📍 Delivery Address</p>
        <div class="card">
          <div>
            <p><strong>Address:</strong></p>
            <p>216 St Paul's Rd, London N1 2LL, UK</p>
            <p><strong>Contact:</strong> +44-784232</p>
          </div>
          <button>✏️</button>
        </div>
        <button class="add">+</button>
      </div>

      <h2 class="title">Shopping List</h2>
      <div v-for="p in products" :key="p.id" class="product-row">
        <img :src="p.img" />
        <div class="info">
          <p class="name">{{ p.name }}</p>
          <div class="tags"><span v-for="v in p.variations" :key="v">{{v}}</span></div>
          <div class="price-row">
            <p class="price">${{p.price}}</p>
            <p class="off">upto {{p.off}} off <span>${{p.old}}</span></p>
          </div>
          <p class="rating">★★☆ {{p.rating}}</p>
        </div>
        <p class="total">Total Order (1) : ${{p.price}}</p>
      </div>
      
      <button class="next" @click="$router.push('/checkoutPayment')">Next</button>
    </div>
  </div>
</template>
<script setup>
const products = [
  {id:1, name: 'Women\'s Casual Wear', variations:['Black','Red'], price:'34.00', old:'64.00', off:'33%', rating:'4.8', img:'https://images.unsplash.com/photo-1647058551618-3c836c6045d2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Z2lybCUyMHdlYXIlMjB0c2hpcnR8ZW58MHx8MHx8fDA%3D'},
  {id:2, name: 'Men\'s Jacket', variations:['Green','Grey'], price:'45.00', old:'67.00', off:'28%', rating:'4.7', img:'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=200'}
]
</script>
<style scoped> /* Reutilise le style de Profile + ajoute ça */
.phone-frame { background: #F5F5F5; display: flex; justify-content: center; }
.checkout-screen { background: #FFF; width: 100%; max-width: 420px; padding: 24px; border-radius: 32px; }
.header { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
.header h1 { font-size: 20px; font-weight: 800; margin: 0 auto 0 0; }
.header button { background: none; border: none; font-size: 24px; }
.title { font-weight: 700; margin: 16px 0 8px 0; }
.address-block .card { display: flex; justify-content: space-between; background: #F9F9F9; padding: 12px; border-radius: 12px; }
.address-block .card p { margin: 2px 0; font-size: 14px; }
.add { width: 48px; height: 48px; border: 1px dashed #CCC; background: none; border-radius: 12px; font-size: 24px; margin-top: 8px; }
.product-row { display: flex; gap: 12px; border-bottom: 1px solid #EEE; padding: 16px 0; position: relative; }
.product-row img { width: 90px; height: 90px; border-radius: 12px; object-fit: cover; }
.info .name { font-weight: 700; margin: 0; }
.tags span { background: #F5F5F5; padding: 2px 8px; border-radius: 6px; font-size: 12px; margin-right: 4px; }
.price { font-weight: 800; } .off { color: #FF4D67; font-size: 12px; } .off span { text-decoration: line-through; color: #999; }
.rating { color: #FFA500; font-size: 12px; }
.total { position: absolute; bottom: 16px; right: 0; font-weight: 700; }
.next { width: 100%; background: #FF4D67; color: white; border: none; padding: 16px; border-radius: 12px; font-weight: 800; font-size: 16px; margin-top: 24px; }
</style>