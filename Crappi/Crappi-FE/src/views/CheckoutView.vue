<template>
  <div class="checkout-page">
    <div class="page-header">
      <h1>Checkout</h1>
    </div>

    <LoadingSpinner v-if="loading" message="Procesando pedido..." />
    <ErrorMessage v-if="error" :message="error" />

    <div v-if="!loading" class="checkout-content">
      <div v-if="addresses.length === 0" class="empty-state">
        <p>Necesitas añadir una dirección antes de hacer checkout</p>
        <router-link to="/addresses" class="btn-action">Añadir Dirección</router-link>
      </div>

      <div v-else class="checkout-form">
        <div class="checkout-section">
          <div class="section-header">
            <h2>Seleccionar Dirección de Entrega</h2>
            <button class="btn-add-address" @click="showAddAddressForm = !showAddAddressForm">
              {{ showAddAddressForm ? ' Cancelar' : ' Nueva Dirección' }}
            </button>
          </div>

          
          <div v-if="showAddAddressForm" class="add-address-form">
            <h3>Nueva Dirección</h3>
            <form @submit.prevent="handleAddAddress">
              <div class="form-row">
                <div class="form-group">
                  <label>Etiqueta <span class="required">*</span></label>
                  <input
                    v-model="newAddress.label"
                    type="text"
                    placeholder="ej: Casa, Oficina"
                    required
                  />
                </div>
                <div class="form-group">
                  <label>Ciudad <span class="required">*</span></label>
                  <input 
                    v-model="newAddress.city" 
                    type="text" 
                    placeholder="Ciudad" 
                    required 
                  />
                </div>
              </div>
              <div class="form-group">
                <label>Calle y Número <span class="required">*</span></label>
                <input
                  v-model="newAddress.street"
                  type="text"
                  placeholder="Calle y número"
                  required
                />
              </div>
              <div class="form-group">
                <label class="checkbox-label">
                  <input
                    v-model="newAddress.isDefault"
                    type="checkbox"
                    class="checkbox"
                  />
                  Establecer como dirección predeterminada
                </label>
              </div>
              <button type="submit" class="btn-save-address" :disabled="savingAddress">
                {{ savingAddress ? 'Guardando...' : 'Guardar Dirección' }}
              </button>
            </form>
          </div>

          
          <div class="addresses-list">
            <div
              v-for="address in addresses"
              :key="address.id"
              :class="['address-card', { selected: selectedAddressId === address.id }]"
              @click="selectedAddressId = address.id"
            >
              <div class="address-content">
                <h4>{{ address.label }}</h4>
                <p>{{ address.street }}, {{ address.city }}</p>
                <span v-if="address.isDefault" class="default-badge">Predeterminada</span>
              </div>
              <div v-if="selectedAddressId === address.id" class="selected-indicator">✓</div>
            </div>
          </div>
        </div>

        <div class="checkout-summary">
          <h2>Resumen del Pedido</h2>
          <div class="summary-items">
            <div v-for="item in cartItems" :key="item.id" class="summary-item">
              <span>{{ item.name }} x{{ item.quantity }}</span>
              <span>${{ (item.unitPrice * item.quantity).toFixed(2) }}</span>
            </div>
          </div>
          <div class="summary-row">
            <span>Subtotal</span>
            <span>${{ subtotal.toFixed(2) }}</span>
          </div>
          <div class="summary-row">
            <span>Envío</span>
            <span>${{ deliveryFee.toFixed(2) }}</span>
          </div>
          <div class="summary-row total">
            <span>Total</span>
            <span>${{ total.toFixed(2) }}</span>
          </div>
          <button
            class="btn-confirm"
            :disabled="!selectedAddressId || processing"
            @click="handleConfirmOrder"
          >
            {{ processing ? 'Procesando...' : 'Confirmar Pedido' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useCartStore } from "@/stores/cart.store";
import { useAddressesStore } from "@/stores/addresses.store";
import { useOrdersStore } from "@/stores/orders.store";
import { useRestaurantsStore } from "@/stores/restaurants.store";
import LoadingSpinner from "@/components/common/LoadingSpinner.vue";
import ErrorMessage from "@/components/common/ErrorMessage.vue";
const router = useRouter();
const cartStore = useCartStore();
const addressesStore = useAddressesStore();
const ordersStore = useOrdersStore();
const restaurantsStore = useRestaurantsStore();
const selectedAddressId = ref(null);
const processing = ref(false);
const showAddAddressForm = ref(false);
const savingAddress = ref(false);
const newAddress = ref({
    label: "",
    street: "",
    city: "",
    isDefault: false
});
const loading = computed(() => addressesStore.loading);
const error = computed(() => addressesStore.error);
const addresses = computed(() => addressesStore.addresses);
const cartItems = computed(() => cartStore.items);
const subtotal = computed(() => cartStore.subtotal);
const deliveryFee = computed(() => cartStore.deliveryFee);
const total = computed(() => cartStore.total);
onMounted(() => {
    loadCheckoutData();
});
function loadCheckoutData() {
    addressesStore.fetchAddresses();
    cartStore.fetchCart();
    setTimeout(() => {
        const defaultAddress = addresses.value.find((addr) => addr.isDefault);
        if (defaultAddress) {
            selectedAddressId.value = defaultAddress.id;
        }
        else if (addresses.value.length > 0) {
            selectedAddressId.value = addresses.value[0].id;
        }
    }, 100);
}
async function handleAddAddress() {
    if (!newAddress.value.label || !newAddress.value.street || !newAddress.value.city) {
        alert("\u26A0\uFE0F Por favor completa todos los campos");
        return;
    }
    savingAddress.value = true;
    try {
        await addressesStore.addAddress(newAddress.value);
        await addressesStore.fetchAddresses();
        const addedAddress = addresses.value.find(addr => addr.label === newAddress.value.label &&
            addr.street === newAddress.value.street);
        if (addedAddress) {
            selectedAddressId.value = addedAddress.id;
        }
        alert("\u2705 Direcci\u00F3n a\u00F1adida correctamente");
        newAddress.value = {
            label: "",
            street: "",
            city: "",
            isDefault: false
        };
        showAddAddressForm.value = false;
    }
    catch (err) {
        alert("\u274C Error al a\u00F1adir direcci\u00F3n");
        console.error("Error adding address:", err);
    }
    finally {
        savingAddress.value = false;
    }
}
async function handleConfirmOrder() {
    if (!selectedAddressId.value) {
        alert("\u26A0\uFE0F Por favor selecciona una direcci\u00F3n");
        return;
    }
    processing.value = true;
    try {
        const restaurantId = restaurantsStore.currentRestaurant?.id;
        if (!restaurantId) {
            alert("\u26A0\uFE0F Error: No se encontr\u00F3 informaci\u00F3n del restaurante");
            router.push("/cart");
            return;
        }
        const order = await ordersStore.checkout(restaurantId, selectedAddressId.value);
        cartStore.clearCart();
        await cartStore.fetchCart();
        alert("\u2705 Pedido confirmado exitosamente");
        router.push(`/orders/${order.id}`);
    }
    catch (err) {
        alert("\u274C Error al confirmar el pedido");
        console.error("Checkout error:", err);
    }
    finally {
        processing.value = false;
    }
}
</script>

<style scoped>
.checkout-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.page-header {
  margin-bottom: 2rem;
}

.page-header h1 {
  color: #2c3e50;
}

.checkout-content {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

@media (min-width: 768px) {
  .checkout-content {
    grid-template-columns: 2fr 1fr;
  }
}

.checkout-section {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.section-header h2 {
  margin: 0;
  color: #2c3e50;
}

.btn-add-address {
  padding: 0.5rem 1rem;
  background-color: #4ecdc4;
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
  font-size: 0.9rem;
}

.btn-add-address:hover {
  background-color: #3db5ae;
}

.add-address-form {
  background-color: #f8f9fa;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 1.5rem;
  border: 2px dashed #4ecdc4;
}

.add-address-form h3 {
  margin: 0 0 1rem 0;
  color: #2c3e50;
  font-size: 1rem;
}

.add-address-form form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

@media (max-width: 640px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  margin-bottom: 0.5rem;
  color: #2c3e50;
  font-weight: 600;
  font-size: 0.9rem;
}

.required {
  color: #ff6b6b;
}

.form-group input[type='text'] {
  padding: 0.75rem;
  border: 2px solid #ddd;
  border-radius: 6px;
  font-size: 1rem;
  transition: border-color 0.2s;
}

.form-group input[type='text']:focus {
  outline: none;
  border-color: #4ecdc4;
}

.checkbox-label {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.checkbox {
  margin-right: 0.5rem;
  cursor: pointer;
}

.btn-save-address {
  padding: 0.75rem 1.5rem;
  background-color: #4ecdc4;
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-save-address:hover:not(:disabled) {
  background-color: #3db5ae;
}

.btn-save-address:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.checkout-section h2 {
  margin: 0 0 1.5rem 0;
  color: #2c3e50;
}

.addresses-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.address-card {
  padding: 1rem;
  border: 2px solid #eee;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
}

.address-card:hover {
  border-color: #4ecdc4;
  box-shadow: 0 2px 8px rgba(78, 205, 196, 0.2);
}

.address-card.selected {
  border-color: #4ecdc4;
  background-color: #f0fffe;
}

.address-content {
  flex: 1;
}

.selected-indicator {
  font-size: 1.5rem;
  color: #4ecdc4;
  font-weight: bold;
}

.address-card h4 {
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
}

.address-card p {
  margin: 0 0 0.5rem 0;
  color: #666;
}

.default-badge {
  display: inline-block;
  padding: 0.25rem 0.5rem;
  background-color: #95e1d3;
  color: white;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
}

.checkout-summary {
  position: sticky;
  top: 2rem;
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  height: fit-content;
}

.checkout-summary h2 {
  margin: 0 0 1.5rem 0;
  color: #2c3e50;
}

.summary-items {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #eee;
}

.summary-item {
  display: flex;
  justify-content: space-between;
  color: #666;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
}

.summary-row.total {
  font-size: 1.25rem;
  font-weight: 700;
  color: #2c3e50;
  border-top: 2px solid #eee;
  margin-top: 1rem;
  padding-top: 1rem;
}

.btn-confirm {
  width: 100%;
  padding: 1rem;
  margin-top: 1rem;
  background-color: #00b894;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.125rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-confirm:hover:not(:disabled) {
  background-color: #009976;
}

.btn-confirm:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.empty-state {
  text-align: center;
  padding: 3rem;
  color: #999;
}

.btn-action {
  display: inline-block;
  margin-top: 1rem;
  padding: 1rem 2rem;
  background-color: #ff6b6b;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 600;
}

.btn-action:hover {
  background-color: #ff5252;
}
</style>



