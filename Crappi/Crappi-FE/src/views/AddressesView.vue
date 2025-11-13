<template>
  <div class="addresses-page">
    <div class="page-header">
      <h1>Mis Direcciones</h1>
    </div>

    <LoadingSpinner v-if="loading" message="Cargando direcciones..." />
    <ErrorMessage v-if="error" :message="error" />

    <div v-if="!loading && !error" class="addresses-content">
      <div v-if="addresses.length > 0" class="addresses-list">
        <AddressCard
          v-for="address in addresses"
          :key="address.id"
          :address="address"
        />
      </div>

      <div class="add-address-section">
        <h2>Añadir Nueva Dirección</h2>
        <form class="address-form" @submit.prevent="handleAddAddress">
          <div class="form-group">
            <label>Etiqueta</label>
            <input
              v-model="formData.label"
              type="text"
              placeholder="ej: Casa, Oficina"
              required
            />
          </div>
          <div class="form-group">
            <label>Calle y Número</label>
            <input
              v-model="formData.street"
              type="text"
              placeholder="Calle y número"
              required
            />
          </div>
          <div class="form-group">
            <label>Ciudad</label>
            <input v-model="formData.city" type="text" placeholder="Ciudad" required />
          </div>
          <div class="form-group">
            <label>
              <input
                v-model="formData.isDefault"
                type="checkbox"
                class="checkbox"
              />
              Dirección predeterminada
            </label>
          </div>
          <button type="submit" class="btn-add" :disabled="saving">
            {{ saving ? 'Añadiendo...' : 'Añadir Dirección' }}
          </button>
        </form>
      </div>

      <div v-if="addresses.length === 0" class="empty-state">
        <p>No tienes direcciones guardadas</p>
      </div>
    </div>
  </div>
</template>

<script setup>import { ref, reactive, computed, onMounted } from "vue";
import { useAddressesStore } from "@/stores/addresses.store";
import AddressCard from "@/components/addresses/AddressCard.vue";
import LoadingSpinner from "@/components/common/LoadingSpinner.vue";
import ErrorMessage from "@/components/common/ErrorMessage.vue";
const addressesStore = useAddressesStore();
const loading = computed(() => addressesStore.loading);
const error = computed(() => addressesStore.error);
const addresses = computed(() => addressesStore.addresses);
const saving = ref(false);
const formData = reactive({
    label: "",
    street: "",
    city: "",
    lat: null,
    lng: null,
    isDefault: false,
});
onMounted(() => {
    addressesStore.fetchAddresses();
});
async function handleAddAddress() {
    saving.value = true;
    try {
        await addressesStore.addAddress(formData);
        alert("\u2705 Direcci\u00F3n a\u00F1adida correctamente");
        formData.label = "";
        formData.street = "";
        formData.city = "";
        formData.isDefault = false;
    }
    catch (err) {
        console.error("Error adding address:", err);
    }
    finally {
        saving.value = false;
    }
}
</script>

<style scoped>
.addresses-page {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.page-header {
  margin-bottom: 2rem;
}

.page-header h1 {
  color: #2c3e50;
}

.addresses-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.addresses-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.add-address-section {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.add-address-section h2 {
  margin: 0 0 1.5rem 0;
  color: #2c3e50;
}

.address-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  margin-bottom: 0.5rem;
  color: #666;
  font-weight: 600;
}

.form-group input[type='text'] {
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 1rem;
}

.checkbox {
  margin-right: 0.5rem;
}

.btn-add {
  padding: 0.75rem 2rem;
  background-color: #ff6b6b;
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-add:hover:not(:disabled) {
  background-color: #ff5252;
}

.btn-add:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.empty-state {
  text-align: center;
  padding: 2rem;
  color: #999;
}
</style>



