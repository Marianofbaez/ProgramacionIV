<template>
  <div class="profile-page">
    <div class="page-header">
      <h1>Mi Perfil</h1>
    </div>

    <div class="profile-content">
      <LoadingSpinner v-if="loading" message="Cargando perfil..." />
      <ErrorMessage v-if="error" :message="error" />

      <div v-if="!loading && !error && user" class="profile-card">
        <div class="profile-section">
          <h2>Información Personal</h2>
          <form @submit.prevent="handleUpdateProfile">
            <div class="form-group">
              <label>Nombre</label>
              <input v-model="formData.name" type="text" />
            </div>
            <div class="form-group">
              <label>Email</label>
              <input v-model="user.email" type="email" disabled />
            </div>
            <div class="form-group">
              <label>Teléfono</label>
              <input v-model="formData.phone" type="tel" />
            </div>
            <button type="submit" class="btn-save" :disabled="saving">
              {{ saving ? 'Guardando...' : 'Guardar Cambios' }}
            </button>
          </form>
        </div>

        <div class="profile-section">
          <h2>Acciones</h2>
          <router-link to="/addresses" class="btn-action">
            📍 Gestionar Direcciones
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>import { ref, reactive, computed, onMounted } from "vue";
import { useAuthStore } from "@/stores/auth.store";
import LoadingSpinner from "@/components/common/LoadingSpinner.vue";
import ErrorMessage from "@/components/common/ErrorMessage.vue";
const authStore = useAuthStore();
const user = computed(() => authStore.user);
const loading = ref(false);
const saving = ref(false);
const error = ref("");
const formData = reactive({
    name: "",
    phone: "",
});
onMounted(() => {
    loadUser();
});
function loadUser() {
    loading.value = true;
    authStore.fetchUser().finally(() => {
        loading.value = false;
        if (user.value) {
            formData.name = user.value.name || "";
            formData.phone = user.value.phone || "";
        }
    });
}
async function handleUpdateProfile() {
    saving.value = true;
    error.value = "";
    try {
        await authStore.updateProfile({
            name: formData.name,
            phone: formData.phone,
        });
        alert("\u2705 Perfil actualizado correctamente");
    }
    catch (err) {
        error.value = "Error al actualizar el perfil";
    }
    finally {
        saving.value = false;
    }
}
</script>

<style scoped>
.profile-page {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.page-header {
  margin-bottom: 2rem;
}

.page-header h1 {
  color: #2c3e50;
}

.profile-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.profile-card {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.profile-section {
  margin-bottom: 2rem;
}

.profile-section:last-child {
  margin-bottom: 0;
}

.profile-section h2 {
  margin: 0 0 1.5rem 0;
  color: #2c3e50;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: #666;
  font-weight: 600;
}

.form-group input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 1rem;
}

.form-group input:disabled {
  background-color: #f5f5f5;
  cursor: not-allowed;
}

.btn-save {
  padding: 0.75rem 2rem;
  background-color: #ff6b6b;
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-save:hover:not(:disabled) {
  background-color: #ff5252;
}

.btn-save:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-action {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background-color: #4ecdc4;
  color: white;
  text-decoration: none;
  border-radius: 6px;
  font-weight: 600;
  transition: background-color 0.2s;
}

.btn-action:hover {
  background-color: #3db5ae;
}
</style>

