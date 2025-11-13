"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VendorMenuController = void 0;
const common_1 = require("@nestjs/common");
const RestaurantRepository_port_1 = require("../domain/repositories/RestaurantRepository.port");
const create_menu_item_dto_1 = require("../app/dtos/create-menu-item.dto");
const patch_menu_item_dto_1 = require("../app/dtos/patch-menu-item.dto");
const update_restaurant_dto_1 = require("../app/dtos/update-restaurant.dto");
const MenuItem_mapper_1 = require("../app/mappers/MenuItem.mapper");
const auth_1 = require("../../core/auth");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const menuitem_orm_1 = require("../infra/menuitem.orm");
const GetRestaurantOrders_usecase_1 = require("../../orders/app/use-cases/GetRestaurantOrders.usecase");
let VendorMenuController = class VendorMenuController {
    constructor(repo, menuItemRepo, getRestaurantOrdersUseCase) {
        this.repo = repo;
        this.menuItemRepo = menuItemRepo;
        this.getRestaurantOrdersUseCase = getRestaurantOrdersUseCase;
    }
    async getMyRestaurant(req) {
        const userId = req.user.sub;
        const restaurant = await this.repo.findByOwnerId(userId);
        if (!restaurant) {
            throw new common_1.NotFoundException("No se encontr\u00F3 un restaurante asociado a este usuario");
        }
        return {
            id: restaurant.id,
            name: restaurant.name,
            categories: restaurant.categories,
            ratingAvg: restaurant.ratingAvg,
            isOpen: restaurant.isOpen,
            ownerId: restaurant.ownerId
        };
    }
    async updateMyRestaurant(req, dto) {
        const userId = req.user.sub;
        const restaurant = await this.repo.findByOwnerId(userId);
        if (!restaurant) {
            throw new common_1.NotFoundException("No se encontr\u00F3 un restaurante asociado a este usuario");
        }
        const updated = await this.repo.updateRestaurant(restaurant.id, dto);
        if (!updated) {
            throw new common_1.NotFoundException("Error al actualizar el restaurante");
        }
        return {
            id: updated.id,
            name: updated.name,
            categories: updated.categories,
            ratingAvg: updated.ratingAvg,
            isOpen: updated.isOpen,
            ownerId: updated.ownerId
        };
    }
    async getMyMenu(req) {
        const userId = req.user.sub;
        const restaurant = await this.repo.findByOwnerId(userId);
        if (!restaurant) {
            throw new common_1.NotFoundException("No se encontr\u00F3 un restaurante asociado a este usuario");
        }
        const menu = await this.repo.getMenu(restaurant.id);
        return menu.map(MenuItem_mapper_1.toMenuItemDto);
    }
    async create(req, dto) {
        const userId = req.user.sub;
        const restaurant = await this.repo.findByOwnerId(userId);
        if (!restaurant) {
            throw new common_1.NotFoundException("No se encontr\u00F3 un restaurante asociado a este usuario");
        }
        if (dto.restaurantId !== restaurant.id) {
            throw new common_1.ForbiddenException("No tienes permiso para agregar items a este restaurante");
        }
        const created = await this.repo.createMenuItem({ ...dto, isAvailable: true });
        return (0, MenuItem_mapper_1.toMenuItemDto)(created);
    }
    async patch(req, id, dto) {
        const userId = req.user.sub;
        const restaurant = await this.repo.findByOwnerId(userId);
        if (!restaurant) {
            throw new common_1.NotFoundException("No se encontr\u00F3 un restaurante asociado a este usuario");
        }
        const item = await this.menuItemRepo.findOne({ where: { id } });
        if (!item) {
            throw new common_1.NotFoundException("Item no encontrado");
        }
        if (item.restaurantId !== restaurant.id) {
            throw new common_1.ForbiddenException("No tienes permiso para modificar este item");
        }
        const patch = { ...dto };
        const patched = await this.repo.updateMenuItem(id, patch);
        return patched ? (0, MenuItem_mapper_1.toMenuItemDto)(patched) : null;
    }
    async getMyOrders(req) {
        const userId = req.user.sub;
        const restaurant = await this.repo.findByOwnerId(userId);
        if (!restaurant) {
            throw new common_1.NotFoundException("No se encontr\u00F3 un restaurante asociado a este usuario");
        }
        return this.getRestaurantOrdersUseCase.execute(restaurant.id);
    }
};
exports.VendorMenuController = VendorMenuController;
__decorate([
    (0, common_1.Get)("restaurant"),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], VendorMenuController.prototype, "getMyRestaurant", null);
__decorate([
    (0, common_1.Patch)("restaurant"),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, update_restaurant_dto_1.UpdateRestaurantDto]),
    __metadata("design:returntype", Promise)
], VendorMenuController.prototype, "updateMyRestaurant", null);
__decorate([
    (0, common_1.Get)("menu-items"),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], VendorMenuController.prototype, "getMyMenu", null);
__decorate([
    (0, common_1.Post)("menu-items"),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_menu_item_dto_1.CreateMenuItemDto]),
    __metadata("design:returntype", Promise)
], VendorMenuController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)("menu-items/:id"),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)("id")),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, patch_menu_item_dto_1.PatchMenuItemDto]),
    __metadata("design:returntype", Promise)
], VendorMenuController.prototype, "patch", null);
__decorate([
    (0, common_1.Get)("orders"),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], VendorMenuController.prototype, "getMyOrders", null);
exports.VendorMenuController = VendorMenuController = __decorate([
    (0, common_1.Controller)("vendor"),
    (0, common_1.UseGuards)(auth_1.JwtAuthGuard, auth_1.RolesGuard),
    (0, auth_1.Roles)("VENDOR"),
    __param(0, (0, common_1.Inject)(RestaurantRepository_port_1.RESTAURANT_REPOSITORY)),
    __param(1, (0, typeorm_1.InjectRepository)(menuitem_orm_1.MenuItemOrm)),
    __metadata("design:paramtypes", [Object, typeorm_2.Repository, GetRestaurantOrders_usecase_1.GetRestaurantOrdersUseCase])
], VendorMenuController);
//# sourceMappingURL=vendor-menu.controller.js.map