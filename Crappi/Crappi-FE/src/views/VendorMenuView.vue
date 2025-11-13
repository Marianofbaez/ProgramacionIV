<template>
  <div class="vendor-menu-page">
    <div class="page-header">
      <div class="header-left">
        <h1>Gestionar Menú</h1>
        <div v-if="restaurantName" class="restaurant-info">
          <span class="restaurant-name">{{ restaurantName }}</span>
          <button class="btn-edit-restaurant" @click="showEditRestaurantModal = true" title="Editar nombre del restaurante">
            Editar
          </button>
        </div>
      </div>
      <button class="btn-add" @click="showAddModal = true">
        + Agregar Item
      </button>
    </div>

    <LoadingSpinner v-if="loading" message="Cargando menú..." />
    <ErrorMessage v-if="error" :message="error" />

    <div v-if="!loading && !error" class="menu-items">
      <div v-if="menuItems.length > 0" class="items-grid">
        <div v-for="item in menuItems" :key="item.id" class="menu-item-card">
          <div class="item-image">
            <img v-if="item.image" :src="item.image" :alt="item.name" />
            <div v-else class="placeholder-image">🍽️</div>
          </div>
          <div class="item-info">
            <h3>{{ item.name }}</h3>
            <p class="item-description">{{ item.description }}</p>
            <p class="item-price">${{ item.price.toFixed(2) }}</p>
            <div class="item-actions">
              <button class="btn-edit" @click="handleEditItem(item)">
                Editar
              </button>
              <button class="btn-delete" @click="handleDeleteItem(item.id)">
                Eliminar
              </button>
            </div>
          </div>
        </div>
      </div>
      <div v-else class="empty-state">
        <p>No hay items en el menú</p>
        <button class="btn-add" @click="showAddModal = true">
          Agregar Primer Item
        </button>
      </div>
    </div>

    
    <div v-if="showEditRestaurantModal" class="modal-overlay" @click="showEditRestaurantModal = false">
      <div class="modal-content" @click.stop>
        <h2>Editar Nombre del Restaurante</h2>
        <form @submit.prevent="handleUpdateRestaurantName">
          <div class="form-group">
            <label>Nombre del Restaurante</label>
            <input v-model="restaurantNameEdit" type="text" required minlength="3" />
          </div>
          <div class="form-actions">
            <button type="button" class="btn-cancel" @click="showEditRestaurantModal = false">
              Cancelar
            </button>
            <button type="submit" class="btn-save">
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>

    
    <div v-if="showAddModal" class="modal-overlay" @click="showAddModal = false">
      <div class="modal-content" @click.stop>
        <h2>{{ editingItem ? 'Editar Item' : 'Agregar Item' }}</h2>
        <form @submit.prevent="handleSaveItem">
          <div class="form-group">
            <label>Nombre</label>
            <input v-model="formData.name" type="text" required />
          </div>
          <div class="form-group">
            <label>Descripción</label>
            <textarea v-model="formData.description" required></textarea>
          </div>
          <div class="form-group">
            <label>Precio</label>
            <input v-model.number="formData.price" type="number" step="0.01" required />
          </div>
          <div class="form-group">
            <label>Imagen URL (opcional)</label>
            <input v-model="formData.image" type="url" />
          </div>
          <div class="form-actions">
            <button type="button" class="btn-cancel" @click="showAddModal = false">
              Cancelar
            </button>
            <button type="submit" class="btn-save">
              {{ editingItem ? 'Guardar Cambios' : 'Agregar Item' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>import { ref, onMounted } from "vue";
import { useAuthStore } from "@/stores/auth.store";
import { restaurantsService } from "@/api/services/restaurants.service";
import LoadingSpinner from "@/components/common/LoadingSpinner.vue";
import ErrorMessage from "@/components/common/ErrorMessage.vue";
const loading = ref(false);
const error = ref(null);
const menuItems = ref([]);
const showAddModal = ref(false);
const showEditRestaurantModal = ref(false);
const editingItem = ref(null);
const vendorRestaurantId = ref(null);
const restaurantName = ref("");
const restaurantNameEdit = ref("");
const authStore = useAuthStore();
const formData = ref({
    name: "",
    description: "",
    price: 0,
    image: "",
});
onMounted(() => {
    init();
});
async function init() {
    loading.value = true;
    error.value = null;
    try {
        const restaurantResp = await restaurantsService.getMyRestaurant();
        vendorRestaurantId.value = restaurantResp.data.id;
        restaurantName.value = restaurantResp.data.name;
        restaurantNameEdit.value = restaurantResp.data.name;
        await loadMenu();
    }
    catch (err) {
        console.error(err);
        error.value = err?.response?.data?.message || err?.message || "Error al inicializar vista de men\u00FA";
    }
    finally {
        loading.value = false;
    }
}
async function loadMenu() {
    loading.value = true;
    error.value = null;
    try {
        const response = await restaurantsService.getMyMenu();
        menuItems.value = Array.isArray(response.data) ? response.data : [];
    }
    catch (err) {
        error.value = err?.response?.data?.message || "Error al cargar el men\u00FA";
        console.error("Error loading menu:", err);
    }
    finally {
        loading.value = false;
    }
}
function handleEditItem(item) {
    editingItem.value = item;
    formData.value = {
        name: item.name,
        description: item.description,
        price: item.price,
        image: item.image || "",
    };
    showAddModal.value = true;
}
async function handleDeleteItem(itemId) {
    if (confirm("\u00BFEst\u00E1s seguro de eliminar este item?")) {
        loading.value = true;
        error.value = null;
        try {
            await restaurantsService.deleteMenuItem(itemId);
            await loadMenu();
        }
        catch (err) {
            error.value = "Error al eliminar el item";
            console.error("Error deleting item:", err);
        }
        finally {
            loading.value = false;
        }
    }
}
async function handleSaveItem() {
    loading.value = true;
    error.value = null;
    try {
        if (!vendorRestaurantId.value) {
            throw new Error("No se pudo determinar el restaurante del vendedor");
        }
        const itemData = {
            name: formData.value.name,
            description: formData.value.description,
            price: formData.value.price,
            image: formData.value.image || null,
            restaurantId: vendorRestaurantId.value,
        };
        if (editingItem.value) {
            await restaurantsService.updateMenuItem(editingItem.value.id, itemData);
        }
        else {
            await restaurantsService.addMenuItem(itemData);
        }
        await loadMenu();
        showAddModal.value = false;
        resetForm();
    }
    catch (err) {
        error.value = editingItem.value
            ? "Error al actualizar el item"
            : "Error al agregar el item";
        console.error("Error saving item:", err);
    }
    finally {
        loading.value = false;
    }
}
function resetForm() {
    formData.value = {
        name: "",
        description: "",
        price: 0,
        image: "",
    };
    editingItem.value = null;
}
async function handleUpdateRestaurantName() {
    if (!restaurantNameEdit.value || restaurantNameEdit.value.length < 3) {
        alert("\u26A0\uFE0F El nombre debe tener al menos 3 caracteres");
        return;
    }
    loading.value = true;
    error.value = null;
    try {
        await restaurantsService.updateMyRestaurant({ name: restaurantNameEdit.value });
        restaurantName.value = restaurantNameEdit.value;
        showEditRestaurantModal.value = false;
        alert("\u2705 Nombre del restaurante actualizado correctamente");
    }
    catch (err) {
        error.value = "Error al actualizar el nombre del restaurante";
        console.error("Error updating restaurant name:", err);
        alert("\u274C Error al actualizar el nombre del restaurante");
    }
    finally {
        loading.value = false;
    }
}
</script>

<style scoped>
.vendor-menu-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.header-left {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.page-header h1 {
  color: #2c3e50;
  margin: 0;
}

.restaurant-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.restaurant-name {
  font-size: 1rem;
  color: #666;
  font-weight: 500;
}

.btn-edit-restaurant {
  padding: 0.75rem 1.5rem;
  background-color: #4ecdc4;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-edit-restaurant:hover {
  transform: scale(1.2);
}

.btn-add {
  padding: 0.75rem 1.5rem;
  background-color: #4ecdc4;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-add:hover {
  background-color: #3db5ae;
}

.menu-items {
  margin-top: 2rem;
}

.items-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

.menu-item-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;
}

.menu-item-card:hover {
  transform: translateY(-4px);
}

.item-image {
  width: 100%;
  height: 200px;
  background-color: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.placeholder-image {
  font-size: 4rem;
}

.item-info {
  padding: 1.5rem;
}

.item-info h3 {
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
}

.item-description {
  margin: 0 0 1rem 0;
  color: #666;
  font-size: 0.9rem;
}

.item-price {
  margin: 0 0 1rem 0;
  font-size: 1.5rem;
  font-weight: 700;
  color: #ff6b6b;
}

.item-actions {
  display: flex;
  gap: 0.5rem;
}

.btn-edit,
.btn-delete {
  flex: 1;
  padding: 0.5rem;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-edit {
  background-color: #4ecdc4;
  color: white;
}

.btn-edit:hover {
  background-color: #3db5ae;
}

.btn-delete {
  background-color: #ff6b6b;
  color: white;
}

.btn-delete:hover {
  background-color: #ff5252;
}

.empty-state {
  text-align: center;
  padding: 3rem;
  color: #999;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-content h2 {
  margin: 0 0 1.5rem 0;
  color: #2c3e50;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: #2c3e50;
  font-weight: 600;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 1rem;
}

.form-group textarea {
  min-height: 100px;
  resize: vertical;
}

.form-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
}

.btn-cancel,
.btn-save {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-cancel {
  background-color: #ddd;
  color: #666;
}

.btn-cancel:hover {
  background-color: #ccc;
}

.btn-save {
  background-color: #4ecdc4;
  color: white;
}

.btn-save:hover {
  background-color: #3db5ae;
}
</style>


