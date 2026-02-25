<script setup lang="ts">
const model = defineModel()
</script>
<template>
  <h2>Adresse de livraison</h2>
  <FormAddress v-model="model" />
</template>
