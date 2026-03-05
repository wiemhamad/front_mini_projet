<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
  initial: { type: Object, default: null },
});
const emit = defineEmits(['close', 'save']);

// Champs API
const nom = ref('');
const quantiteParUnite = ref('');
const prixUnitaire = ref(0);
const unitesEnStock = ref(0);
const niveauDeReappro = ref(0);
const indisponible = ref(false);
const imageURL = ref('');
const fournisseur = ref(1); // par défaut

watch(
  () => props.initial,
  (val) => {
    nom.value = val?.nom ?? '';
    quantiteParUnite.value = val?.quantiteParUnite ?? '';
    prixUnitaire.value = val?.prixUnitaire ?? 0;
    unitesEnStock.value = val?.unitesEnStock ?? 0;
    niveauDeReappro.value = val?.niveauDeReappro ?? 0;
    indisponible.value = val?.indisponible ?? false;
    imageURL.value = val?.imageURL ?? '';
    fournisseur.value = val?.fournisseur ?? 1;
  },
  { immediate: true }
);

function submit() {
  if (!nom.value.trim()) {
    alert('Le nom est obligatoire.');
    return;
  }
  if (
    Number(prixUnitaire.value) < 0 ||
    Number(unitesEnStock.value) < 0 ||
    Number(niveauDeReappro.value) < 0
  ) {
    alert('Les valeurs numériques doivent être positives.');
    return;
  }

  emit('save', {
    
    reference: props.initial?.reference,
    nom: nom.value.trim(),
    quantiteParUnite: quantiteParUnite.value.trim(),
    prixUnitaire: Number(prixUnitaire.value),
    unitesEnStock: Number(unitesEnStock.value),
    niveauDeReappro: Number(niveauDeReappro.value),
    indisponible: Boolean(indisponible.value),
    imageURL: imageURL.value.trim(),
    fournisseur: Number(fournisseur.value),
  });
}
</script>

<template>
  <div class="overlay" @click.self="emit('close')">
    <div class="modal">
      <h2>{{ initial ? 'Modifier' : 'Ajouter' }} un médicament</h2>

      <label>Nom</label>
      <input v-model="nom" placeholder="Ex: Paracétamol 500mg" />

      <label>Quantité par unité</label>
      <input
        v-model="quantiteParUnite"
        placeholder="Ex: Boîte de 16 comprimés"
      />

      <div class="two">
        <div>
          <label>Prix unitaire (€)</label>
          <input
            v-model.number="prixUnitaire"
            type="number"
            min="0"
            step="0.1"
          />
        </div>
        <div>
          <label>Unités en stock</label>
          <input v-model.number="unitesEnStock" type="number" min="0" />
        </div>
      </div>

      <div class="two">
        <div>
          <label>Niveau de réappro</label>
          <input v-model.number="niveauDeReappro" type="number" min="0" />
        </div>
        <div>
          <label>Fournisseur (id)</label>
          <input v-model.number="fournisseur" type="number" min="1" />
        </div>
      </div>

      <label>Image (URL)</label>
      <input v-model="imageURL" placeholder="https://..." />

      <label class="check">
        <input v-model="indisponible" type="checkbox" />
        Indisponible
      </label>

      <div class="row">
        <button class="btn" @click="emit('close')">Annuler</button>
        <button class="btn primary" @click="submit">Enregistrer</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}
.modal {
  width: min(560px, 100%);
  background: white;
  border-radius: 18px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
label {
  font-size: 14px;
  color: #444;
  margin-top: 6px;
}
input {
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid #ddd;
}
.two {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.check {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 8px;
}
.row {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 10px;
}
.btn {
  padding: 8px 12px;
  border-radius: 10px;
  border: 1px solid #ddd;
  background: white;
  cursor: pointer;
}
.btn.primary {
  background: #1f7aec;
  color: white;
  border-color: #1f7aec;
}
</style>
