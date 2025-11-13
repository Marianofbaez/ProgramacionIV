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
exports.AddItemToCartUseCase = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const CartRepository_port_1 = require("../../domain/repositories/CartRepository.port");
const Cart_1 = require("../../domain/entities/Cart");
const menuitem_orm_1 = require("../../../restaurants/infra/menuitem.orm");
let AddItemToCartUseCase = class AddItemToCartUseCase {
    constructor(cartRepo, menuRepo) {
        this.cartRepo = cartRepo;
        this.menuRepo = menuRepo;
    }
    async execute(userId, menuItemId, quantity) {
        let cart = await this.cartRepo.findByUserId(userId);
        if (!cart) {
            cart = await this.cartRepo.createCart(userId);
        }
        const menuItem = await this.menuRepo.findOne({ where: { id: menuItemId } });
        if (!menuItem) {
            throw new common_1.NotFoundException("Menu item not found");
        }
        const newItem = new Cart_1.CartItem("", cart.id, menuItem.id, quantity, menuItem.price);
        const savedItem = await this.cartRepo.addItem(newItem);
        return savedItem;
    }
};
exports.AddItemToCartUseCase = AddItemToCartUseCase;
exports.AddItemToCartUseCase = AddItemToCartUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(CartRepository_port_1.CART_REPOSITORY)),
    __param(1, (0, typeorm_1.InjectRepository)(menuitem_orm_1.MenuItemOrm)),
    __metadata("design:paramtypes", [Object, typeorm_2.Repository])
], AddItemToCartUseCase);
//# sourceMappingURL=AddItemToCart.usecase.js.map