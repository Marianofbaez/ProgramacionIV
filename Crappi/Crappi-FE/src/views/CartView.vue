<template>
  <div class="cart-page">
    <div class="page-header">
      <h1>Mi Carrito</h1>
    </div>

    <LoadingSpinner v-if="loading" message="Cargando carrito..." />
    <ErrorMessage v-if="error" :message="error" />

    <div v-if="!loading && !error" class="cart-content">
      <div v-if="items.length > 0" class="cart-items">
        <CartItem
          v-for="item in items"
          :key="item.id"
          :item="item"
          @update-quantity="handleUpdateQuantity"
          @delete-item="handleDeleteItem"
        />
      </div>

      <div v-if="items.length > 0" class="cart-summary-container">
        <CartSummary
          :subtotal="subtotal"
          :delivery-fee="deliveryFee"
          :total="total"
          @checkout="handleCheckout"
        />
      </div>

      <div v-if="items.length === 0 && !loading" class="empty-state">
        <p>Tu carrito está vacío</p>
        <router-link to="/restaurants" class="btn-shop">Explorar Restaurantes</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { useCartStore } from "@/stores/cart.store";
import { useAddressesStore } from "@/stores/addresses.store";
import CartItem from "@/components/cart/CartItem.vue";
import CartSummary from "@/components/cart/CartSummary.vue";
import LoadingSpinner from "@/components/common/LoadingSpinner.vue";
import ErrorMessage from "@/components/common/ErrorMessage.vue";
const router = useRouter();
const cartStore = useCartStore();
const addressesStore = useAddressesStore();
const loading = computed(() => cartStore.loading);
const error = computed(() => cartStore.error);
const items = computed(() => cartStore.items);
const subtotal = computed(() => cartStore.subtotal);
const deliveryFee = computed(() => cartStore.deliveryFee);
const taxes = computed(() => cartStore.taxes);
const total = computed(() => cartStore.total);
onMounted(() => {
    cartStore.fetchCart();
    addressesStore.fetchAddresses();
});
async function handleUpdateQuantity(itemId, newQuantity) {
    try {
        await cartStore.updateQuantity(itemId, newQuantity);
    }
    catch (err) {
        console.error("Error updating quantity:", err);
    }
}
async function handleDeleteItem(itemId) {
    try {
        await cartStore.deleteItem(itemId);
    }
    catch (err) {
        console.error("Error deleting item:", err);
    }
}
function handleCheckout() {
    if (addressesStore.addresses.length === 0) {
        alert("\u26A0\uFE0F Necesitas a\u00F1adir una direcci\u00F3n primero");
        router.push("/addresses");
        return;
    }
    router.push("/checkout");
}
</script>

<style scoped>
.cart-page {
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

.cart-content {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

@media (min-width: 768px) {
  .cart-content {
    grid-template-columns: 2fr 1fr;
  }
}

.cart-items {
  display: flex;
  flex-direction: column;
}

.cart-summary-container {
  position: sticky;
  top: 2rem;
  height: fit-content;
}

.empty-state {
  text-align: center;
  padding: 3rem;
  color: #999;
}

.btn-shop {
  display: inline-block;
  margin-top: 1rem;
  padding: 1rem 2rem;
  background-color: #ff6b6b;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 600;
}

.btn-shop:hover {
  background-color: #ff5252;
}
</style>



