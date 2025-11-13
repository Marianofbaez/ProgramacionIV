<template>
  <div class="order-card" @click="handleClick">
    <div class="order-header">
      <div class="order-info">
        <h4>Pedido #{{ order.id.substring(0, 8) }}</h4>
        <p class="date">{{ formatDate(order.createdAt) }}</p>
      </div>
      <OrderStatusBadge :status="order.status" />
    </div>
    <div class="order-details">
      <p class="total">Total: ${{ order.total.toFixed(2) }}</p>
      <p class="items">{{ order.items.length }} item(s)</p>
    </div>
  </div>
</template>

<script setup>import { defineProps, defineEmits } from "vue";
import OrderStatusBadge from "./OrderStatusBadge.vue";
const props = defineProps({
    order: {
        type: Object,
        required: true,
    },
});
const emit = defineEmits(["click"]);
function handleClick() {
    emit("click", props.order.id);
}
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString("es-ES", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}
</script>

<style scoped>
.order-card {
  background: white;
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.order-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 0.5rem;
}

.order-info h4 {
  margin: 0 0 0.25rem 0;
  color: #2c3e50;
}

.date {
  margin: 0;
  color: #666;
  font-size: 0.875rem;
}

.order-details {
  display: flex;
  justify-content: space-between;
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid #f0f0f0;
}

.total {
  margin: 0;
  font-weight: 700;
  color: #ff6b6b;
  font-size: 1.125rem;
}

.items {
  margin: 0;
  color: #666;
  font-size: 0.875rem;
}
</style>



