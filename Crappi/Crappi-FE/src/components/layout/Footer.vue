<template>
  <footer class="footer">
    <div class="container">
      <p>&copy; 2025 Crappi</p>
      <div class="links">
        <a href="#about">Sobre Nosotros</a>
        <a href="#contact">Contacto</a>
        <a href="#terms">Términos</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background-color: #2c3e50;
  color: white;
  padding: 2rem 0;
  margin-top: auto;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 1rem;
}

.links {
  display: flex;
  gap: 2rem;
}

.links a {
  color: white;
  text-decoration: none;
  transition: color 0.2s;
}

.links a:hover {
  color: #ff6b6b;
}

@media (max-width: 768px) {
  .container {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }

  .links {
    flex-direction: column;
    gap: 0.5rem;
  }
}
</style>



