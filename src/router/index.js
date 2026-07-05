import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'Splash', component: () => import('../views/SplashView.vue') },
  { path: '/onboard1', name: 'Onboard1', component: () => import('../views/Onboard1View.vue') },
  { path: '/onboard2', name: 'Onboard2', component: () => import('../views/Onboard2View.vue') },
  { path: '/welcome', name: 'Welcome', component: () => import('../views/WelcomeView.vue') },
  { path: '/login', name: 'Login', component: () => import('../views/LoginView.vue') },
  { path: '/register', name: 'register', component: () => import('../views/registerView.vue') },
  { path: '/signup', name: 'Signup', component: () => import('../views/SignupView.vue') },
  { path: '/forgot', name: 'Forgot', component: () => import('../views/ForgotView.vue') },
  { path: '/home', name: 'Home', component: () => import('../views/ProductList.vue') },
  { path: '/product', name: 'Product', component: () => import('../views/ProductView.vue') },
  { path: '/Listproduct', name: 'Listproduct', component: () => import('../views/ProductList.vue') },
  { path: '/cart', name: 'Cart', component: () => import('../views/CartView.vue') },
  { path: '/checkout', name: 'Checkout', component: () => import('../views/CheckoutView.vue') },
  { path: '/success', name: 'Success', component: () => import('../views/SuccessView.vue') },
  { path: '/profile', name: 'Profile', component: () => import('../views/ProfileView.vue') },
  { path: '/wishlist', name: 'wishlist', component: {template: '<div>Wishlist Page</div>'}, meta: { requiresAuth: true } },
{ path: '/cart', name: 'cart', component: {template: '<div>Cart Page</div>'}, meta: { requiresAuth: true } },
{ path: '/search', name: 'search', component: {template: '<div>Search Page</div>'}, meta: { requiresAuth: true } },
 { path: '/checkoutreview', name: 'CheckoutREVIEW', component: () => import('../views/CheckoutReview.vue') },
  { path: '/checkoutbag', name: 'Checkoutbag', component: () => import('../views/CheckoutBag.vue') },
   { path: '/checkoutPayment', name: 'Checkoutpayment', component: () => import('../views/CheckoutPayment.vue') },
]
export default createRouter({ history: createWebHistory(), routes })  