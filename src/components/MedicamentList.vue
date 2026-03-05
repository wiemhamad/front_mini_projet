<script setup>
import { ref, onMounted, computed } from 'vue';
import MedicamentCard from './MedicamentCard.vue';
import MedicamentForm from './MedicamentForm.vue';
import SearchBar from './SearchBar.vue';

import {
  getAllMedicaments,
  deleteMedicament,
  updateMedicament,
  createMedicament,
} from '../services/medicaments.service';

const medicaments = ref([]);
const loading = ref(false);
const error = ref('');

const search = ref('');
const showForm = ref(false);
const editing = ref(null); // médicament en cours de modification

//  Recherche  : on cherche sur "nom" (pas denomination)
const filteredMedicaments = computed(() => {
  const s = search.value.trim().toLowerCase();
  if (!s) return medicaments.value;
  return medicaments.value.filter((m) =>
    (m.nom || '').toLowerCase().includes(s)
  );
});

async function load() {
  try {
    loading.value = true;
    error.value = '';
    medicaments.value = await getAllMedicaments();
  } catch (e) {
    error.value = 'Impossible de charger les médicaments.';
    console.error(e);
  } finally {
    loading.value = false;
  }
}
onMounted(load);

// --- actions UI ---
function openAdd() {
  editing.value = null;
  showForm.value = true;
}

function openEdit(med) {
  editing.value = { ...med };
  showForm.value = true;
}

async function onSave(payload) {
  try {
    if (editing.value) {
      // update par reference
      await updateMedicament(editing.value.reference, payload);
    } else {
      await createMedicament(payload);
    }
    showForm.value = false;
    await load();
  } catch (e) {
    console.error(e);
    alert("Erreur lors de l'enregistrement.");
  }
}

async function onDelete(reference) {
  if (!confirm('Supprimer ce médicament ?')) return;
  await deleteMedicament(reference);
  await load();
}

//  +1 / -1 sur "unitesEnStock" 
async function changeQte(med, delta) {
  const newQte = (med.unitesEnStock ?? 0) + delta;
  if (newQte < 0) return;

  const payload = { ...med, unitesEnStock: newQte };
  await updateMedicament(med.reference, payload);
  await load();
}
</script>

<template>
  <div class="container">
    <header class="topbar">
      <h1>Ma Pharmacie</h1>
      <button class="btn primary" @click="openAdd">+ Ajouter</button>
    </header>

    <SearchBar v-model="search" />

    <p v-if="loading">Chargement...</p>
    <p v-if="error" class="error">{{ error }}</p>

    <!--  si recherche vide -->
    <p
      v-if="!loading && !error && filteredMedicaments.length === 0"
      class="muted"
    >
      Aucun médicament trouvé.
    </p>

    <div class="grid">
      <MedicamentCard
        v-for="m in filteredMedicaments"
        :key="m.reference"
        :med="m"
        @edit="openEdit"
        @delete="onDelete"
        @plus="changeQte(m, +1)"
        @minus="changeQte(m, -1)"
      />
    </div>

    <MedicamentForm
      v-if="showForm"
      :initial="editing"
      @close="showForm = false"
      @save="onSave"
    />
  </div>
</template>







<style scoped>
.container {
  max-width: 1000px;
  margin: 24px auto;
  padding: 0 16px;
  font-family: system-ui, Arial;
}
.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 12px;
  margin-top: 12px;
}
.btn {
  padding: 8px 12px;
  border-radius: 10px;
  border: 1px solid #ddd;
  cursor: pointer;
  background: white;
}
.btn.primary {
  background: #1f7aec;
  color: white;
  border-color: #1f7aec;
}
.error {
  color: #b00020;
}
.muted {
  color: #666;
}
</style>
