<template>
  <HeaderBlock />
  <main>
    <RouterView />
  </main>
  <FooterBlock />
</template>

<script setup lang="ts">
import HeaderBlock from '@/components/HeaderBlock.vue'
import FooterBlock from '@/components/FooterBlock.vue'
</script>