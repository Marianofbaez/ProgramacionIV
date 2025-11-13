<template>
  <div class="driver-earnings-page">
    <div class="page-header">
      <h1>Mis Ganancias</h1>
    </div>

    <LoadingSpinner v-if="loading" message="Cargando ganancias..." />
    <ErrorMessage v-if="error" :message="error" />

    <div v-if="!loading && !error" class="earnings-content">
      <div class="stats-grid">
        <div class="stat-card primary">
          <h3>Ganancias Totales</h3>
          <p class="stat-value">${{ earnings.total?.toFixed(2) || '0.00' }}</p>
        </div>
        <div class="stat-card">
          <h3>Pedidos Entregados</h3>
          <p class="stat-value">{{ earnings.count || 0 }}</p>
        </div>
        <div class="stat-card">
          <h3>Promedio por Pedido</h3>
          <p class="stat-value">
            ${{ earnings.count > 0 ? (earnings.total / earnings.count).toFixed(2) : '0.00' }}
          </p>
        </div>
      </div>

      <div class="earnings-history">
        <h2>Historial de Pedidos Entregados</h2>
        <LoadingSpinner v-if="loadingHistory" message="Cargando historial..." />
        <div v-if="!loadingHistory && deliveries.length > 0" class="deliveries-list">
          <div v-for="delivery in deliveries" :key="delivery.id" class="delivery-card">
            <div class="delivery-info">
              <div>
                <h4>Pedido #{{ delivery.orderId?.substring(0, 8) || delivery.id }}</h4>
                <p class="delivery-date">{{ formatDate(delivery.completedAt) }}</p>
              </div>
              <div class="delivery-amount">
                <strong>${{ delivery.earnings?.toFixed(2) || '0.00' }}</strong>
              </div>
            </div>
            <div class="delivery-details">
              <p class="order-total-info">Total del pedido: ${{ delivery.total?.toFixed(2) || '0.00' }}</p>
              <div v-if="delivery.items && delivery.items.length > 0" class="order-items-list">
                <p class="items-label">Items:</p>
                <ul class="items-list">
                  <li v-for="item in delivery.items" :key="item.id">
                    {{ item.quantity }}x {{ item.name || item.nameSnapshot || 'Item' }} - ${{ (item.unitPrice || item.unitPriceSnapshot || 0).toFixed(2) }}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div v-if="!loadingHistory && deliveries.length === 0" class="empty-state">
          <p>No hay entregas registradas</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>import { ref, onMounted } from "vue";
import { driversService } from "@/api/services/drivers.service";
import LoadingSpinner from "@/components/common/LoadingSpinner.vue";
import ErrorMessage from "@/components/common/ErrorMessage.vue";
const loading = ref(false);
const loadingHistory = ref(false);
const error = ref(null);
const earnings = ref({ total: 0, count: 0 });
const deliveries = ref([]);
onMounted(() => {
    loadEarnings();
    loadDeliveries();
});
async function loadEarnings() {
    loading.value = true;
    error.value = null;
    try {
        const response = await driversService.getEarnings();
        earnings.value = response.data || { total: 0, count: 0 };
    }
    catch (err) {
        error.value = "Error al cargar las ganancias";
        console.error("Error loading earnings:", err);
    }
    finally {
        loading.value = false;
    }
}
async function loadDeliveries() {
    loadingHistory.value = true;
    try {
        const response = await driversService.getDeliveredOrdersHistory();
        deliveries.value = Array.isArray(response.data) ? response.data : [];
    }
    catch (err) {
        console.error("Error loading deliveries:", err);
        deliveries.value = [];
    }
    finally {
        loadingHistory.value = false;
    }
}
function formatDate(dateString) {
    if (!dateString)
        return "";
    const date = new Date(dateString);
    return date.toLocaleString("es-ES");
}
</script>

<style scoped>
.driver-earnings-page {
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

.earnings-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.stat-card {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.stat-card.primary {
  background: linear-gradient(135deg, #4ecdc4 0%, #44a08d 100%);
  color: white;
}

.stat-card h3 {
  margin: 0 0 1rem 0;
  font-size: 1rem;
  color: #666;
}

.stat-card.primary h3 {
  color: rgba(255, 255, 255, 0.9);
}

.stat-value {
  margin: 0;
  font-size: 2.5rem;
  font-weight: 700;
  color: #ff6b6b;
}

.stat-card.primary .stat-value {
  color: white;
}

.earnings-history {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.earnings-history h2 {
  margin: 0 0 1.5rem 0;
  color: #2c3e50;
}

.deliveries-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.delivery-card {
  padding: 1.5rem;
  border: 1px solid #eee;
  border-radius: 8px;
  transition: box-shadow 0.2s;
}

.delivery-card:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.delivery-info {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 0.5rem;
}

.delivery-info h4 {
  margin: 0 0 0.25rem 0;
  color: #2c3e50;
}

.delivery-date {
  margin: 0;
  color: #666;
  font-size: 0.9rem;
}

.delivery-amount {
  font-size: 1.5rem;
  color: #4ecdc4;
}

.delivery-details {
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid #f0f0f0;
}

.delivery-details p {
  margin: 0;
  color: #666;
  font-size: 0.9rem;
}

.order-total-info {
  margin-bottom: 0.5rem;
  font-weight: 600;
}

.items-label {
  margin: 0.5rem 0 0.25rem 0;
  font-weight: 600;
  color: #2c3e50;
}

.order-items-list {
  margin-top: 0.5rem;
}

.items-list {
  margin: 0.25rem 0 0 0;
  padding-left: 1.5rem;
  color: #666;
  font-size: 0.9rem;
}

.items-list li {
  margin: 0.25rem 0;
}

.empty-state {
  text-align: center;
  padding: 3rem;
  color: #999;
}
</style>


