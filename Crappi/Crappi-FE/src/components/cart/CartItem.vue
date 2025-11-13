<template>
  <div class="cart-item">
    <div class="item-info">
      <h4>{{ item.name }}</h4>
      <p class="price">${{ item.unitPrice.toFixed(2) }}</p>
    </div>
    <div class="quantity-controls">
      <button class="btn-quantity" @click="handleDecrease">-</button>
      <span class="quantity">{{ item.quantity }}</span>
      <button class="btn-quantity" @click="handleIncrease">+</button>
    </div>
    <div class="item-total">${{ total.toFixed(2) }}</div>
    <button class="btn-delete" @click="handleDelete" title="Eliminar">Eliminar</button>
  </div>
</template>

<script setup>import { computed, defineProps, defineEmits } from "vue";
const props = defineProps({
    item: {
        type: Object,
        required: true,
    },
});
const emit = defineEmits(["update-quantity", "delete-item"]);
const total = computed(() => {
    return props.item.unitPrice * props.item.quantity;
});
function handleDecrease() {
    if (props.item.quantity > 1) {
        emit("update-quantity", props.item.id, props.item.quantity - 1);
    }
}
function handleIncrease() {
    emit("update-quantity", props.item.id, props.item.quantity + 1);
}
function handleDelete() {
    if (confirm("\u00BFEst\u00E1s seguro de que quieres eliminar este producto del carrito?")) {
        emit("delete-item", props.item.id);
    }
}
</script>

<style scoped>
.cart-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  background: white;
  border: 1px solid #eee;
  border-radius: 8px;
  margin-bottom: 0.5rem;
}

.item-info {
  flex: 1;
}

.item-info h4 {
  margin: 0 0 0.25rem 0;
  color: #2c3e50;
}

.price {
  margin: 0;
  color: #666;
  font-size: 0.875rem;
}

.quantity-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.btn-quantity {
  width: 30px;
  height: 30px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s;
}

.btn-quantity:hover {
  background-color: #ff6b6b;
  color: white;
  border-color: #ff6b6b;
}

.quantity {
  font-weight: 600;
  min-width: 30px;
  text-align: center;
}

.item-total {
  font-weight: 700;
  color: #ff6b6b;
  min-width: 80px;
  text-align: right;
}

.btn-delete {
  padding: 0.5rem 1rem;
  background-color: #ff6b6b;
  margin-left: 1rem;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: background-color 0.2s;
}


.btn-delete:hover {
  transform: scale(1.2);
}
</style>

