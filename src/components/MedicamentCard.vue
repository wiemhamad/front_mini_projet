<script setup>
defineProps({
  med: { type: Object, required: true },
});

const emit = defineEmits(['edit', 'delete', 'plus', 'minus']);
</script>

<template>
  <div class="card" :class="{ off: med.indisponible }">
    <div class="left">
      <h3 class="title">
        {{ med.nom }}
        <span v-if="med.indisponible" class="badge">Indisponible</span>
      </h3>

      <p class="muted">{{ med.quantiteParUnite }}</p>

      <p class="line"><strong>Prix :</strong> {{ med.prixUnitaire }} €</p>

      <p class="line">
        <strong>Quantité :</strong> {{ med.unitesEnStock }}
        <span class="reappro" v-if="med.niveauDeReappro != null">
          (réappro &lt; {{ med.niveauDeReappro }})
        </span>
      </p>
    </div>

    <img v-if="med.imageURL" class="img" :src="med.imageURL" alt="médicament" />

    <div class="actions">
      <button class="btn" @click="emit('edit', med)">Modifier</button>
      <button class="btn danger" @click="emit('delete', med.reference)">
        Supprimer
      </button>

      <div class="qte">
        <button class="btn" @click="emit('plus')">+1</button>
        <button class="btn" @click="emit('minus')">-1</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card {
  border: 1px solid #e6e6e6;
  border-radius: 16px;
  padding: 12px;
  background: #fff;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.card.off {
  opacity: 0.7;
}
.title {
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.badge {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid #ddd;
}
.muted {
  color: #666;
  margin: 0;
}
.line {
  margin: 0;
}
.reappro {
  color: #666;
  font-size: 12px;
  margin-left: 6px;
}
.img {
  width: 100%;
  height: 140px;
  object-fit: contain;
  border-radius: 12px;
  background: #f7f7f7;
}

.actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
}
.qte {
  display: flex;
  gap: 8px;
}
.btn {
  padding: 8px 10px;
  border-radius: 10px;
  border: 1px solid #ddd;
  background: white;
  cursor: pointer;
}
.btn.danger {
  border-color: #ffb3b3;
  background: #fff5f5;
}
</style>
