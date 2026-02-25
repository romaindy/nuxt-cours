<script setup>
const cartStore = useCartStore()
</script>
<template>
  <ul class="flex gap-8 justify-center items-center py-4">
    <li>
      <NuxtLink to="/">Accueil</NuxtLink>
    </li>
    <li>
      <NuxtLink to="/dashboard">Tableau de bord</NuxtLink>
    </li>
    <li>
      <NuxtLink to="/cart"
                class="button"
      >Panier
        <template v-if="cartStore.totalItems">({{ cartStore.totalItems }})</template>
      </NuxtLink
      >
    </li>
  </ul>
  <div class="max-w-4xl mt-12 mx-auto">
    <NuxtPage/>
  </div>
</template>
