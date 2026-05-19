<template>
  <h1>Корзина</h1>
  <div v-for="item in cart.items" :key="item.id">
    <img :src="'http://localhost:1452/' + item.images[0]" />
    <p>{{ item.name }} — ${{ item.price }} x {{ item.quantity }}</p>
    <button @click="cart.decreaseQuantity(item.id)">-</button>
            {{ item.quantity }}
    <button @click="cart.addToCart(item)">+</button>
    <button @click="cart.removeFromCart(item.id)">Удалить</button>
  </div>
  <p>Итого: ${{ cart.totalPrice }}</p>
</template>

<script setup lang="ts">
import { useCartStore } from '@/stores/cart'
const cart = useCartStore()
</script>