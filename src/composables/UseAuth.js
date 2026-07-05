import { ref, computed } from 'vue'

const user = ref(JSON.parse(localStorage.getItem('user') || 'null'))

export function useAuth() {
  const isLoggedIn = computed(() => !!user.value)
  const login = (email) => {
    user.value = { email }
    localStorage.setItem('user', JSON.stringify(user.value))
  }
  const logout = () => {
    user.value = null
    localStorage.removeItem('user')
  }
  return { user, isLoggedIn, login, logout }
}