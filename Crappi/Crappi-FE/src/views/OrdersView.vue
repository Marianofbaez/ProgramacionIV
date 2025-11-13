<template>
  <div class="orders-page">
    <div class="page-header">
      <h1>Mis Pedidos</h1>
    </div>

    <LoadingSpinner v-if="loading" message="Cargando pedidos..." />
    <ErrorMessage v-if="error" :message="error" />

    <div v-if="!loading && !error && orders.length > 0" class="orders-list">
      <OrderCard
        v-for="order in orders"
        :key="order.id"
        :order="order"
        @click="handleOrderClick"
      />
    </div>

    <div v-if="!loading && !error && orders.length === 0" class="empty-state">
      <p>No tienes pedidos aún</p>
      <router-link to="/restaurants" class="btn-shop">Explorar Restaurantes</router-link>
    </div>
  </div>
</template>

<script setup>import { computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useOrdersStore } from "@/stores/orders.store";
import OrderCard from "@/components/orders/OrderCard.vue";
import LoadingSpinner from "@/components/common/LoadingSpinner.vue";
import ErrorMessage from "@/components/common/ErrorMessage.vue";
const router = useRouter();
const ordersStore = useOrdersStore();
const orders = computed(() => ordersStore.orders);
const loading = computed(() => ordersStore.loading);
const error = computed(() => ordersStore.error);
onMounted(() => {
    ordersStore.fetchOrders();
});
function handleOrderClick(orderId) {
    router.push(`/orders/${orderId}`);
}
</script>

<style scoped>
.orders-page {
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

.orders-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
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



