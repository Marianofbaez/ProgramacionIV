<template>
  <button
    :class="['btn', variant, { disabled: disabled || loading }]"
    :disabled="disabled || loading"
    @click="$emit('click')"
  >
    <span v-show="loading">⏳</span>
    <slot></slot>
  </button>
</template>

<script setup>import { defineProps, defineEmits } from "vue";
defineProps({
    variant: {
        type: String,
        default: "primary",
        validator: (value) => ["primary", "secondary", "success", "danger", "outline"].includes(value),
    },
    disabled: {
        type: Boolean,
        default: false,
    },
    loading: {
        type: Boolean,
        default: false,
    },
});
defineEmits(["click"]);
</script>

<style scoped>
.btn {
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.btn:not(.disabled):hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.btn:not(.disabled):active {
  transform: translateY(0);
}

.btn.primary {
  background-color: #ff6b6b;
  color: white;
}

.btn.secondary {
  background-color: #4ecdc4;
  color: white;
}

.btn.success {
  background-color: #95e1d3;
  color: white;
}

.btn.danger {
  background-color: #ff4757;
  color: white;
}

.btn.outline {
  background-color: transparent;
  border: 2px solid #ff6b6b;
  color: #ff6b6b;
}

.btn.disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>

