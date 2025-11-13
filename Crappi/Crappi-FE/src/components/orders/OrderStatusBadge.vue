<template>
  <span :class="['badge', statusClass]">
    {{ statusLabel }}
  </span>
</template>

<script setup>import { computed, defineProps } from "vue";
const props = defineProps({
    status: {
        type: String,
        required: true,
    },
});
const statusLabel = computed(() => {
    const labels = {
        PLACED: "Realizado",
        ACCEPTED: "Aceptado",
        PREPARING: "Preparando",
        READY_FOR_PICKUP: "Listo para recoger",
        PICKED_UP: "Recogido",
        ON_THE_WAY: "En camino",
        DELIVERED: "Entregado",
        CANCELLED: "Cancelado",
    };
    return labels[props.status] || props.status;
});
const statusClass = computed(() => {
    const classes = {
        PLACED: "status-placed",
        ACCEPTED: "status-accepted",
        PREPARING: "status-preparing",
        READY_FOR_PICKUP: "status-ready",
        PICKED_UP: "status-picked",
        ON_THE_WAY: "status-ontheway",
        DELIVERED: "status-delivered",
        CANCELLED: "status-cancelled",
    };
    return classes[props.status] || "status-default";
});
</script>

<style scoped>
.badge {
  padding: 0.375rem 0.75rem;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 600;
  white-space: nowrap;
}

.status-placed {
  background-color: #74b9ff;
  color: white;
}

.status-accepted,
.status-preparing {
  background-color: #fdcb6e;
  color: white;
}

.status-ready {
  background-color: #e17055;
  color: white;
}

.status-picked,
.status-ontheway {
  background-color: #a29bfe;
  color: white;
}

.status-delivered {
  background-color: #00b894;
  color: white;
}

.status-cancelled {
  background-color: #636e72;
  color: white;
}
</style>

