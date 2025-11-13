<template>
  <div class="address-card">
    <div class="address-header">
      <h4>{{ address.label }}</h4>
      <span v-if="address.isDefault" class="default-badge">Predeterminada</span>
    </div>
    <p class="address-details">{{ address.street }}, {{ address.city }}</p>
    <div v-if="address.lat && address.lng" class="coordinates">
      📍 {{ address.lat.toFixed(4) }}, {{ address.lng.toFixed(4) }}
    </div>
  </div>
</template>

<script setup>import { defineProps } from "vue";
defineProps({
    address: {
        type: Object,
        required: true,
    },
});
</script>

<style scoped>
.address-card {
  background: white;
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
}

.address-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.address-header h4 {
  margin: 0;
  color: #2c3e50;
}

.default-badge {
  padding: 0.25rem 0.5rem;
  background-color: #95e1d3;
  color: white;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
}

.address-details {
  margin: 0 0 0.25rem 0;
  color: #666;
}

.coordinates {
  margin: 0;
  font-size: 0.875rem;
  color: #999;
}
</style>

