<template>
  <div class="home">
    <div class="hero">
      <h1>Bienvenido a Crappi</h1>
      <p>Tu app de delivery favorita</p>
      <router-link to="/restaurants" class="btn-hero">
        Explorar Restaurantes
      </router-link>
    </div>
    <div class="features">
      <div class="feature">
        <h3>Rápido</h3>
        <p>Entrega express en tu ubicación</p>
      </div>
      <div class="feature">
        <h3>Variado</h3>
        <p>Miles de restaurantes disponibles</p>
      </div>
      <div class="feature">
        <h3>Seguro</h3>
        <p>Pagos seguros y confiables</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home {
  min-height: calc(100vh - 200px);
}

.hero {
  text-align: center;
  padding: 4rem 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.hero h1 {
  font-size: 3rem;
  margin: 0 0 1rem 0;
}

.hero p {
  font-size: 1.25rem;
  margin: 0 0 2rem 0;
  opacity: 0.9;
}

.btn-hero {
  display: inline-block;
  padding: 1rem 2rem;
  background-color: white;
  color: #667eea;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1.125rem;
  transition: transform 0.2s;
}

.btn-hero:hover {
  transform: translateY(-2px);
}

.features {
  max-width: 1200px;
  margin: 3rem auto;
  padding: 0 1rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.feature {
  text-align: center;
  padding: 2rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.feature h3 {
  font-size: 2rem;
  margin: 0 0 1rem 0;
  color: #2c3e50;
}

.feature p {
  color: #666;
  margin: 0;
}

@media (max-width: 768px) {
  .hero h1 {
    font-size: 2rem;
  }

  .features {
    grid-template-columns: 1fr;
  }
}
</style>



