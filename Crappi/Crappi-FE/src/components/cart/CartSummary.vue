<template>
  <div class="cart-summary">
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
    <button class="btn-checkout" @click="handleCheckout">
      Proceder al Checkout
    </button>
  </div>
</template>

<script setup>import { defineProps, defineEmits } from "vue";
const props = defineProps({
    subtotal: {
        type: Number,
        required: true,
    },
    deliveryFee: {
        type: Number,
        required: true,
    },
    total: {
        type: Number,
        required: true,
    },
});
const emit = defineEmits(["checkout"]);
function handleCheckout() {
    emit("checkout");
}
</script>

<style scoped>
.cart-summary {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  color: #666;
}

.summary-row.total {
  font-size: 1.25rem;
  font-weight: 700;
  color: #2c3e50;
  border-top: 2px solid #eee;
  margin-top: 0.5rem;
  padding-top: 1rem;
}

.btn-checkout {
  width: 100%;
  padding: 1rem;
  margin-top: 1rem;
  background-color: #ff6b6b;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.125rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-checkout:hover {
  background-color: #ff5252;
}
</style>

