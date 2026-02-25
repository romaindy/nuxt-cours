<script setup>
const cartStore = useCartStore()
</script>

<template>
  <h1>Votre panier</h1>

  <ul class="my-8">
    <li class="bg-zinc-100 my-2 rounded-xl p-4" v-for="product in cartStore.cart" :key="product.id">
      <strong>{{ product.name }} x {{ product.quantity }}</strong>
      <strong> Prix unitaire : </strong>{{ product.price }} € <br />
      <strong> Sous total : </strong> {{ (product.price * product.quantity).toFixed(2) }} €
    </li>
  </ul>

  <template v-if="cartStore.totalItems">
    <h3>Nombre de produits dans votre panier : {{ cartStore.totalItems }}</h3>
    <h3>Total de votre panier : {{ cartStore.totalCart.toFixed(2) }} €</h3>
  </template>
  <template v-else>
    <p>Aucun produit dans votre panier.</p>
  </template>
</template>
