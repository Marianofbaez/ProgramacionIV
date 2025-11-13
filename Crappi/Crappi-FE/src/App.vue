<template>
  <div id="app">
    <Header />
    <main class="main-content">
      <router-view />
    </main>
    <Footer />
  </div>
</template>

<script setup>import { onMounted } from "vue";
import { useAuthStore } from "@/stores/auth.store";
import Header from "@/components/layout/Header.vue";
import Footer from "@/components/layout/Footer.vue";
const authStore = useAuthStore();
onMounted(() => {
    if (authStore.isAuthenticated && !authStore.user) {
        authStore.fetchUser();
    }
});
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue',
    Arial, sans-serif;
  background-color: #f5f5f5;
  color: #2c3e50;
}

#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main-content {
  flex: 1;
  padding: 2rem 0;
}

@media (max-width: 768px) {
  .main-content {
    padding: 1rem 0;
  }
}
</style>



