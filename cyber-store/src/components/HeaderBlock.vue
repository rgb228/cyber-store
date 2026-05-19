<template>
  <header>
    <div class="logo">cyber</div>

    <nav>
      <RouterLink to="/">Главная</RouterLink>
      <RouterLink to="/catalog">Каталог</RouterLink>
      <RouterLink to="/cart">Корзина</RouterLink>
      <RouterLink to="/favorites">Избранное ({{ fav.count }})</RouterLink>
    </nav>

    <SearchBox />
  </header>
</template>

<script setup lang="ts">
import SearchBox from '@/components/SearchBox.vue'
import { useFavoritesStore } from '@/stores/favorites'

const fav = useFavoritesStore()
</script>

<style scoped>
header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 40px;
  background: white;
  border-bottom: 1px solid #ccc;
}

.logo {
  font-size: 24px;
  font-weight: bold;
}

nav {
  display: flex;
  gap: 20px;
}

nav a {
  text-decoration: none;
  color: #666;
}
</style>