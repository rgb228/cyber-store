import { createRouter, createWebHistory } from 'vue-router'
import IndexPage from '@/pages/IndexPage.vue'
import CatalogPage from '@/pages/CatalogPage.vue'
import CartPage from '@/pages/CartPage.vue'
import ProductPage from '@/pages/ProductPage.vue'
import FavoritesPage from '@/pages/FavoritesPage.vue'

const routes = [
  { path: '/', component: IndexPage },
  { path: '/catalog', component: CatalogPage },
  { path: '/cart', component: CartPage },
  { path: '/product/:id', component: ProductPage},
  { path: '/favorites', component: FavoritesPage }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router