<template>
  <div class="vendor-orders-page">
    <div class="page-header">
      <h1>Órdenes del Restaurante</h1>
    </div>

    <div class="filters">
      <button
        v-for="status in statusFilters"
        :key="status.value"
        :class="['filter-btn', { active: selectedStatus === status.value }]"
        @click="selectedStatus = status.value"
      >
        {{ status.label }}
      </button>
    </div>

    <LoadingSpinner v-if="loading" message="Cargando órdenes..." />
    <ErrorMessage v-if="error" :message="error" />

    <div v-if="!loading && !error && filteredOrders.length > 0" class="orders-list">
      <div v-for="order in filteredOrders" :key="order.id" class="order-card">
        <div class="order-header">
          <div>
            <h3>Pedido #{{ order.id.substring(0, 8) }}</h3>
            <p class="order-time">{{ formatDate(order.createdAt) }}</p>
          </div>
          <OrderStatusBadge :status="order.status" />
        </div>

        <div class="order-items">
          <div v-for="item in order.items" :key="item.id" class="order-item">
            <span>{{ item.quantity }}x {{ item.name }}</span>
            <span>${{ (item.unitPrice * item.quantity).toFixed(2) }}</span>
          </div>
        </div>

        <div class="order-footer">
          <div class="order-total">
            <strong>Total: ${{ order.total.toFixed(2) }}</strong>
          </div>
          <div class="order-actions">
            <button
              v-if="canUpdateStatus(order.status)"
              class="btn-update"
              @click="handleUpdateStatus(order.id, order.status)"
            >
              {{ getStatusAction(order.status) }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="!loading && !error && filteredOrders.length === 0" class="empty-state">
      <p>No hay órdenes{{ selectedStatus ? ` con estado ${getStatusLabel(selectedStatus)}` : '' }}</p>
    </div>
  </div>
</template>

<script setup>import { ref, computed, onMounted } from "vue";
import { restaurantsService } from "@/api/services/restaurants.service";
import { ordersService } from "@/api/services/orders.service";
import OrderStatusBadge from "@/components/orders/OrderStatusBadge.vue";
import LoadingSpinner from "@/components/common/LoadingSpinner.vue";
import ErrorMessage from "@/components/common/ErrorMessage.vue";
const loading = ref(false);
const error = ref(null);
const orders = ref([]);
const selectedStatus = ref(null);
const statusFilters = [
    { value: null, label: "Todas" },
    { value: "PLACED", label: "Pendientes" },
    { value: "ACCEPTED", label: "Aceptadas" },
    { value: "PREPARING", label: "En Preparaci\u00F3n" },
    { value: "READY_FOR_PICKUP", label: "Listas para Recoger" },
    { value: "PICKED_UP", label: "Recogidas" },
    { value: "ON_THE_WAY", label: "En Camino" },
    { value: "DELIVERED", label: "Entregadas" },
];
const filteredOrders = computed(() => {
    if (!selectedStatus.value)
        return orders.value;
    return orders.value.filter(order => order.status === selectedStatus.value);
});
onMounted(() => {
    loadOrders();
});
async function loadOrders() {
    loading.value = true;
    error.value = null;
    try {
        const response = await restaurantsService.getMyRestaurantOrders();
        orders.value = Array.isArray(response.data) ? response.data : [];
    }
    catch (err) {
        error.value = err?.response?.data?.message || "Error al cargar las \u00F3rdenes";
        console.error("Error loading orders:", err);
    }
    finally {
        loading.value = false;
    }
}
function formatDate(dateString) {
    if (!dateString)
        return "";
    const date = new Date(dateString);
    return date.toLocaleString("es-ES");
}
function canUpdateStatus(status) {
    const updateableStatuses = ["PLACED", "ACCEPTED", "PREPARING", "READY_FOR_PICKUP"];
    return updateableStatuses.includes(status);
}
function getNextStatus(currentStatus) {
    const statusFlow = {
        PLACED: "ACCEPTED",
        ACCEPTED: "PREPARING",
        PREPARING: "READY_FOR_PICKUP",
        READY_FOR_PICKUP: "DELIVERED",
    };
    return statusFlow[currentStatus] || currentStatus;
}
function getStatusAction(status) {
    const actions = {
        PLACED: "Aceptar",
        ACCEPTED: "Iniciar Preparaci\u00F3n",
        PREPARING: "Marcar como Listo",
        READY_FOR_PICKUP: "Completar",
    };
    return actions[status] || "Actualizar";
}
function getStatusLabel(status) {
    const filter = statusFilters.find(f => f.value === status);
    return filter ? filter.label : status;
}
async function handleUpdateStatus(orderId, currentStatus) {
    try {
        const action = getActionForStatus(currentStatus);
        await ordersService.updateOrderStatus(orderId, action);
        await loadOrders();
        alert("\u2705 Estado actualizado correctamente");
    }
    catch (err) {
        alert("\u274C Error al actualizar el estado");
        console.error("Error updating status:", err);
    }
}
function getActionForStatus(currentStatus) {
    const actionMap = {
        PLACED: "accept",
        ACCEPTED: "prepare",
        PREPARING: "ready",
    };
    return actionMap[currentStatus] || "accept";
}
</script>

<style scoped>
.vendor-orders-page {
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

.filters {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 0.5rem 1rem;
  background-color: white;
  border: 2px solid #ddd;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s;
}

.filter-btn:hover {
  border-color: #4ecdc4;
}

.filter-btn.active {
  background-color: #4ecdc4;
  border-color: #4ecdc4;
  color: white;
}

.orders-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.order-card {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #eee;
}

.order-header h3 {
  margin: 0 0 0.25rem 0;
  color: #2c3e50;
}

.order-time {
  margin: 0;
  color: #666;
  font-size: 0.9rem;
}

.order-items {
  margin-bottom: 1rem;
}

.order-item {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  color: #666;
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 1rem;
  border-top: 1px solid #eee;
}

.order-total {
  font-size: 1.25rem;
  color: #2c3e50;
}

.order-actions {
  display: flex;
  gap: 0.5rem;
}

.btn-update {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
  background-color: #4ecdc4;
  color: white;
}

.btn-update:hover {
  background-color: #3db5ae;
}

.empty-state {
  text-align: center;
  padding: 3rem;
  color: #999;
}
</style>


