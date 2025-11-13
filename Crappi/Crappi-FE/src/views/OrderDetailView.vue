<template>
  <div class="order-detail-page">
    <div class="page-header">
      <h1>Detalle del Pedido</h1>
      <router-link to="/orders" class="btn-back">← Volver</router-link>
    </div>

    <LoadingSpinner v-if="loading" message="Cargando pedido..." />
    <ErrorMessage v-if="error" :message="error" />

    <div v-if="!loading && !error && order" class="order-detail">
      <div class="order-header">
        <div class="order-info">
          <h2>Pedido #{{ order.id.substring(0, 8) }}</h2>
          <p class="date">{{ formatDate(order.createdAt) }}</p>
        </div>
        <OrderStatusBadge :status="order.status" />
      </div>

      <div class="order-items-section">
        <h3>Items</h3>
        <div class="items-list">
          <div v-for="item in order.items" :key="item.id" class="item-row">
            <span class="item-name">{{ item.name }}</span>
            <span class="item-quantity">x{{ item.quantity }}</span>
            <span class="item-price">${{ (item.unitPrice * item.quantity).toFixed(2) }}</span>
          </div>
        </div>
      </div>

      <div class="order-total">
        <p class="total-label">Total</p>
        <p class="total-amount">${{ order.total.toFixed(2) }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>import { computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import { useOrdersStore } from "@/stores/orders.store";
import OrderStatusBadge from "@/components/orders/OrderStatusBadge.vue";
import LoadingSpinner from "@/components/common/LoadingSpinner.vue";
import ErrorMessage from "@/components/common/ErrorMessage.vue";
const route = useRoute();
const ordersStore = useOrdersStore();
const orderId = route.params.id;
const order = computed(() => ordersStore.currentOrder);
const loading = computed(() => ordersStore.loading);
const error = computed(() => ordersStore.error);
onMounted(() => {
    ordersStore.fetchOrderById(orderId);
});
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString("es-ES", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}
</script>

<style scoped>
.order-detail-page {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.page-header h1 {
  margin: 0;
  color: #2c3e50;
}

.btn-back {
  padding: 0.5rem 1rem;
  background-color: #f0f0f0;
  color: #2c3e50;
  text-decoration: none;
  border-radius: 6px;
  font-weight: 600;
  transition: background-color 0.2s;
}

.btn-back:hover {
  background-color: #e0e0e0;
}

.order-detail {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 2px solid #eee;
}

.order-info h2 {
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
}

.date {
  margin: 0;
  color: #666;
}

.order-items-section h3 {
  margin: 0 0 1rem 0;
  color: #2c3e50;
}

.items-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.item-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  background-color: #f9f9f9;
  border-radius: 6px;
}

.item-name {
  flex: 1;
  font-weight: 600;
}

.item-quantity {
  margin: 0 1rem;
  color: #666;
}

.item-price {
  font-weight: 700;
  color: #ff6b6b;
}

.order-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 1.5rem;
  border-top: 2px solid #eee;
}

.total-label {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: #2c3e50;
}

.total-amount {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
  color: #ff6b6b;
}
</style>



