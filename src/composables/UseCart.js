import { ref, computed } from 'vue'

const cart = ref(JSON.parse(localStorage.getItem('cart') || '[]'))

export function useCart() {
  const cartCount = computed(() => cart.value.reduce((sum, i) => sum + i.qty, 0))
  
  const addItem = (item) => {
    const exist = cart.value.find(i => i.id === item.id && i.size === item.size)
    if (exist) exist.qty++
    else cart.value.push({ ...item, qty: 1 })
    localStorage.setItem('cart', JSON.stringify(cart.value))
  }
  return { cart, cartCount, addItem }
}