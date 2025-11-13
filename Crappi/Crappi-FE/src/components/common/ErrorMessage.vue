<template>
  <div v-if="message" class="error-message">
    <div class="error-icon">⚠️</div>
    <p>{{ message }}</p>
  </div>
</template>

<script setup>import { defineProps } from "vue";
defineProps({
    message: {
        type: String,
        default: "",
    },
});
</script>

<style scoped>
.error-message {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem;
  background-color: #fee;
  border: 1px solid #fcc;
  border-radius: 8px;
  color: #c33;
  margin-bottom: 1rem;
}

.error-icon {
  font-size: 1.5rem;
}
</style>

