<template>
  <div class="login">
    <div class="login-card">
      <h2>Iniciar Sesión</h2>
      <p class="subtitle">Accede con tu cuenta de Google</p>

      <LoadingSpinner v-if="loading" message="Iniciando sesión..." />
      <ErrorMessage v-if="error" :message="error" />

      <button class="btn-google" :disabled="loading" @click="handleGoogleLogin">
        Iniciar sesión
      </button>

      <div class="demo-section">
        
        <div class="role-selector">
          <label>Rol:</label>
          <select v-model="selectedRole" class="role-select">
            <option value="BUYER">Comprador (BUYER)</option>
            <option value="VENDOR">Vendedor (VENDOR)</option>
            <option value="DRIVER">Repartidor (DRIVER)</option>
            <option value="ADMIN">Administrador (ADMIN)</option>
          </select>
        </div>
        <div class="email-selector">
          <label>Email (opcional, para usar datos de seeds):</label>
          <input 
            v-model="userEmail" 
            type="email" 
            class="email-input"
            placeholder="ej: vendor@example.com"
          />
          <small class="email-hint">
            Si dejas vacío, se generará un email automático.
          </small>
        </div>
       
      </div>
    </div>
  </div>
</template>

<script setup>import { ref } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useAuthStore } from "@/stores/auth.store";
import LoadingSpinner from "@/components/common/LoadingSpinner.vue";
import ErrorMessage from "@/components/common/ErrorMessage.vue";
const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();
const loading = ref(false);
const error = ref("");
const selectedRole = ref("BUYER");
const userEmail = ref("");
async function handleGoogleLogin() {
    loading.value = true;
    error.value = "";
    try {
        let mockCode = `mock-google-oauth-code-${selectedRole.value.toLowerCase()}`;
        if (userEmail.value.trim()) {
            mockCode += `-email-${encodeURIComponent(userEmail.value.trim())}`;
        }
        await authStore.login(mockCode);
        const redirect = route.query.redirect || "/";
        router.push(redirect);
    }
    catch (err) {
        error.value = "Error al iniciar sesi\u00F3n. Por favor, intenta de nuevo.";
        console.error("Login error:", err);
    }
    finally {
        loading.value = false;
    }
}
</script>

<style scoped>
.login {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 200px);
  padding: 2rem 1rem;
}

.login-card {
  background: white;
  padding: 3rem;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  max-width: 400px;
  width: 100%;
}

.login-card h2 {
  text-align: center;
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
}

.subtitle {
  text-align: center;
  color: #666;
  margin: 0 0 2rem 0;
}

.btn-google {
  width: 100%;
  padding: 1rem;
  font-size: 1.125rem;
  font-weight: 600;
  background-color: #4285f4;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-google:hover:not(:disabled) {
  background-color: #357ae8;
}

.btn-google:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.demo-section {
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid #eee;
}

.demo-note {
  text-align: center;
  margin: 0 0 1rem 0;
  color: #666;
}

.role-selector {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.role-selector label {
  font-size: 0.9rem;
  font-weight: 600;
  color: #2c3e50;
}

.role-select {
  padding: 0.75rem;
  border: 2px solid #ddd;
  border-radius: 6px;
  font-size: 1rem;
  background-color: white;
  cursor: pointer;
  transition: border-color 0.2s;
}

.role-select:hover {
  border-color: #4ecdc4;
}

.role-select:focus {
  outline: none;
  border-color: #4ecdc4;
}

.email-selector {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 1rem;
}

.email-selector label {
  font-size: 0.9rem;
  font-weight: 600;
  color: #2c3e50;
}

.email-input {
  padding: 0.75rem;
  border: 2px solid #ddd;
  border-radius: 6px;
  font-size: 1rem;
  background-color: white;
  transition: border-color 0.2s;
}

.email-input:hover {
  border-color: #4ecdc4;
}

.email-input:focus {
  outline: none;
  border-color: #4ecdc4;
}

.email-hint {
  color: #999;
  font-size: 0.8rem;
  margin-top: -0.25rem;
}

.demo-hint {
  text-align: center;
  margin: 0.5rem 0 0 0;
  color: #999;
  font-size: 0.85rem;
}
</style>

