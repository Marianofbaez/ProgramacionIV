<template>
  <header class="header">
    <div class="container">
      <div class="logo">
        <router-link to="/">
          <h1>Crappi</h1>
        </router-link>
      </div>
      <nav class="nav">
        
        <router-link v-if="userRole === 'BUYER'" to="/restaurants" class="nav-link">Restaurantes</router-link>
        
        
        <template v-if="userRole === 'BUYER'">
          <router-link to="/cart" class="nav-link">
            Carrito
          </router-link>
          <router-link to="/orders" class="nav-link">
            Mis Pedidos
          </router-link>
        </template>
        
        
        <template v-if="userRole === 'VENDOR'">
          <router-link to="/vendor/menu" class="nav-link">
            Gestionar Menú
          </router-link>
          <router-link to="/vendor/orders" class="nav-link">
            Órdenes del Restaurante
          </router-link>
        </template>
        
        
        <template v-if="userRole === 'DRIVER'">
          <router-link to="/driver/orders" class="nav-link">
            Órdenes Disponibles
          </router-link>
          <router-link to="/driver/earnings" class="nav-link">
            Mis Ganancias
          </router-link>
        </template>
        
        
        <router-link v-if="isAuthenticated && userRole !== 'BUYER' && userRole !== 'VENDOR' && userRole !== 'DRIVER'" to="/profile" class="nav-link">
          Perfil
        </router-link>
        <button v-if="isAuthenticated" class="btn-logout" @click="handleLogout">
          Cerrar Sesión
        </button>
        <!-- <router-link v-else to="/login" class="btn-login">Iniciar Sesión</router-link> -->
      </nav>
    </div>
  </header>
</template>

<script setup>import { computed } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth.store";
const router = useRouter();
const authStore = useAuthStore();
const isAuthenticated = computed(() => authStore.isAuthenticated);
const userRole = computed(() => authStore.userRole);
function handleLogout() {
    authStore.logout();
    router.push("/login");
}
</script>

<style scoped>
.header {
  background-color: #2c3e50;
  color: white;
  padding: 1rem 0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 1rem;
}

.logo h1 {
  margin: 0;
  font-size: 1.5rem;
}

.logo a {
  text-decoration: none;
  color: white;
}

.nav {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.nav-link {
  color: white;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

.nav-link:hover,
.nav-link.router-link-active {
  color: #ff6b6b;
}

.btn-login,
.btn-logout {
  padding: 0.5rem 1rem;
  background-color: #ff6b6b;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: background-color 0.2s;
}

.btn-login:hover,
.btn-logout:hover {
  background-color: #ff5252;
}

@media (max-width: 768px) {
  .nav {
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .logo h1 {
    font-size: 1.2rem;
  }
}
</style>

