<template>
  <div class="driver-dashboard">
    <div class="page-header">
      <h1>Dashboard Repartidor</h1>
    </div>

    <div class="dashboard-content">
      <div class="stats-section">
        <div class="stat-card">
          <h3>Ganancias Totales</h3>
          <p class="stat-value">${{ earnings.total?.toFixed(2) || '0.00' }}</p>
        </div>
        <div class="stat-card">
          <h3>Pedidos Entregados</h3>
          <p class="stat-value">{{ earnings.count || 0 }}</p>
        </div>
      </div>

      <div class="availability-section">
        <h2>Disponibilidad</h2>
        <button
          :class="['btn-toggle', { available: isAvailable }]"
          :disabled="toggleLoading"
          @click="handleToggleAvailability"
        >
          {{ isAvailable ? 'Disponible' : 'No Disponible' }}
        </button>
      </div>

      <div class="orders-section">
        <h2>Mis Pedidos Aceptados</h2>
        <LoadingSpinner v-if="loadingMyOrders" message="Cargando órdenes..." />
        <div v-if="!loadingMyOrders && myAcceptedOrders.length > 0" class="orders-list">
          <div v-for="order in myAcceptedOrders" :key="order.id" class="order-card">
            <div class="order-info">
              <h4>Pedido #{{ order.id.substring(0, 8) }}</h4>
              <p>Total: ${{ order.total.toFixed(2) }}</p>
              <p class="order-status">Estado: {{ getStatusLabel(order.status) }}</p>
            </div>
            <div class="order-actions">
              <button
                v-if="order.status === 'PICKED_UP'"
                class="btn-update-status"
                @click="handleUpdateStatus(order.id, 'ON_THE_WAY')"
              >
                Marcar en Camino
              </button>
              <button
                v-if="order.status === 'ON_THE_WAY' || order.status === 'PICKED_UP'"
                class="btn-deliver"
                @click="handleUpdateStatus(order.id, 'DELIVERED')"
              >
                Marcar Entregado
              </button>
            </div>
          </div>
        </div>
        <div v-if="!loadingMyOrders && myAcceptedOrders.length === 0" class="empty-state">
          <p>No tienes pedidos aceptados</p>
        </div>
      </div>

      <div class="orders-section">
        <h2>Órdenes Disponibles</h2>
        <LoadingSpinner v-if="loadingOrders" message="Cargando órdenes..." />
        <div v-if="!loadingOrders && availableOrders.length > 0" class="orders-list">
          <div v-for="order in availableOrders" :key="order.id" class="order-card">
            <div class="order-info">
              <h4>Pedido #{{ order.id.substring(0, 8) }}</h4>
              <p>Total: ${{ order.total.toFixed(2) }}</p>
            </div>
            <button class="btn-accept" @click="handleAcceptOrder(order.id)">
              Aceptar Pedido
            </button>
          </div>
        </div>
        <div v-if="!loadingOrders && availableOrders.length === 0" class="empty-state">
          <p>No hay pedidos disponibles</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { driversService } from "@/api/services/drivers.service";
import LoadingSpinner from "@/components/common/LoadingSpinner.vue";
const router = useRouter();
const isAvailable = ref(false);
const toggleLoading = ref(false);
const loadingOrders = ref(false);
const loadingMyOrders = ref(false);
const availableOrders = ref([]);
const myAcceptedOrders = ref([]);
const earnings = ref({ total: 0, count: 0 });
onMounted(() => {
    loadEarnings();
    loadAvailableOrders();
    loadMyAcceptedOrders();
});
async function handleToggleAvailability() {
    toggleLoading.value = true;
    try {
        isAvailable.value = !isAvailable.value;
        await driversService.updateAvailability(isAvailable.value);
    }
    catch (err) {
        console.error("Error toggling availability:", err);
        isAvailable.value = !isAvailable.value;
    }
    finally {
        toggleLoading.value = false;
    }
}
async function loadAvailableOrders() {
    loadingOrders.value = true;
    try {
        const response = await driversService.getAvailableOrders("READY_FOR_PICKUP");
        availableOrders.value = response.data;
    }
    catch (err) {
        console.error("Error loading orders:", err);
    }
    finally {
        loadingOrders.value = false;
    }
}
async function loadEarnings() {
    try {
        const response = await driversService.getEarnings();
        earnings.value = response.data;
    }
    catch (err) {
        console.error("Error loading earnings:", err);
    }
}
async function loadMyAcceptedOrders() {
    loadingMyOrders.value = true;
    try {
        const response = await driversService.getMyAcceptedOrders();
        myAcceptedOrders.value = Array.isArray(response.data) ? response.data : [];
    }
    catch (err) {
        console.error("Error loading my accepted orders:", err);
    }
    finally {
        loadingMyOrders.value = false;
    }
}
function getStatusLabel(status) {
    const labels = {
        PICKED_UP: "Recogido",
        ON_THE_WAY: "En Camino",
        DELIVERED: "Entregado"
    };
    return labels[status] || status;
}
async function handleAcceptOrder(orderId) {
    try {
        await driversService.acceptOrder(orderId);
        alert("\u2705 Pedido aceptado");
        loadAvailableOrders();
        loadMyAcceptedOrders();
    }
    catch (err) {
        alert("\u274C Error al aceptar pedido");
        console.error("Error accepting order:", err);
    }
}
async function handleUpdateStatus(orderId, status) {
    try {
        await driversService.updateOrderStatus(orderId, status);
        alert("\u2705 Estado actualizado");
        loadMyAcceptedOrders();
        loadEarnings();
    }
    catch (err) {
        alert("\u274C Error al actualizar estado");
        console.error("Error updating status:", err);
    }
}
</script>

<style scoped>
.driver-dashboard {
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

.dashboard-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.stats-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}

.stat-card {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.stat-card h3 {
  margin: 0 0 1rem 0;
  color: #666;
  font-size: 1rem;
}

.stat-value {
  margin: 0;
  font-size: 2rem;
  font-weight: 700;
  color: #ff6b6b;
}

.availability-section,
.orders-section {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.availability-section h2,
.orders-section h2 {
  margin: 0 0 1.5rem 0;
  color: #2c3e50;
}

.btn-toggle {
  padding: 1rem 2rem;
  font-size: 1.125rem;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-toggle.available {
  background-color: #95e1d3;
  color: white;
}

.btn-toggle:not(.available) {
  background-color: #ff6b6b;
  color: white;
}

.btn-toggle:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.orders-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.order-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  border: 1px solid #eee;
  border-radius: 8px;
}

.order-info h4 {
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
}

.order-info p {
  margin: 0;
  color: #666;
}

.order-status {
  font-size: 0.9rem;
  color: #666;
  margin-top: 0.25rem;
}

.order-actions {
  display: flex;
  gap: 0.5rem;
  flex-direction: column;
}

.btn-accept {
  padding: 0.5rem 1rem;
  background-color: #4ecdc4;
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-accept:hover {
  background-color: #3db5ae;
}

.btn-update-status,
.btn-deliver {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-update-status {
  background-color: #4ecdc4;
  color: white;
}

.btn-update-status:hover {
  background-color: #3db5ae;
}

.btn-deliver {
  background-color: #95e1d3;
  color: white;
}

.btn-deliver:hover {
  background-color: #7dd3c4;
}

.empty-state {
  text-align: center;
  padding: 2rem;
  color: #999;
}
</style>



