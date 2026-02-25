<script setup>
const cartStore = useCartStore()
const scooter = {
  id: 1,
  name: 'Scooter 50cm3',
  description: 'Un super scooter, neuf garanti 2 ans.',
  price: 1299.99,
  stock: 100,
}

const bike = {
  id: 2,
  name: 'Vélo 3000',
  description: 'Un super vélo Décathlon, neuf garanti 2 ans.',
  price: 229,
  stock: 10,
}

const {data} = await useFetch('/api/hello')

</script>
<template>
  <h1>Hello world</h1>
  <p>Bienvenue sur l'application d'exemple.</p>

  <div class="flex gap-4 my-4">
    <Product :product="scooter" />
    <Product :product="bike" />
  </div>

  <h2 class="mt-4">Contenu du panier</h2>
  <pre>{{ cartStore.cart }}</pre>

  <h2 class="mt-4">Appel à la route "hello.get.ts"</h2>
  <pre>{{ data }}</pre>

</template>
