<script setup>
const model = defineModel({ type: String, default: '' });
</script>

<template>
  <div class="search">
    <input v-model="model" placeholder="Rechercher un médicament..." />
  </div>
</template>

<style scoped>
.search {
  margin: 12px 0;
}
input {
  width: 100%;
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid #ddd;
}
</style>
