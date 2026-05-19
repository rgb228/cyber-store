<template>
  <h1>Избранное</h1>
  <div v-for="product in fav.items" :key="product.id">
    <img :src="'http://localhost:1452/' + product.images[0]" />
    <p>{{ product.name }} — ${{ product.price }}</p>
    <RouterLink :to="`/product/${product.id}`">Смотреть</RouterLink>
  </div>
</template>

<script setup lang="ts">
import { useFavoritesStore } from '@/stores/favorites'
const fav = useFavoritesStore()
</script>