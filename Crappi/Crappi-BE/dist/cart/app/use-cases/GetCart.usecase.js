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
exports.GetCartUseCase = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const CartRepository_port_1 = require("../../domain/repositories/CartRepository.port");
const menuitem_orm_1 = require("../../../restaurants/infra/menuitem.orm");
let GetCartUseCase = class GetCartUseCase {
    constructor(cartRepo, menuRepo) {
        this.cartRepo = cartRepo;
        this.menuRepo = menuRepo;
    }
    async execute(userId) {
        let cart = await this.cartRepo.findByUserId(userId);
        if (!cart) {
            cart = await this.cartRepo.createCart(userId);
        }
        const items = await this.cartRepo.listItems(cart.id);
        const itemsWithNames = await Promise.all(items.map(async (item) => {
            const menuItem = await this.menuRepo.findOne({ where: { id: item.menuItemId } });
            return {
                ...item,
                name: menuItem?.name || "Item no disponible"
            };
        }));
        const subtotal = items.reduce((sum, item) => sum + item.unitPriceSnapshot * item.quantity, 0);
        const deliveryFee = 1.99;
        const taxes = 0;
        const total = +(subtotal + deliveryFee).toFixed(2);
        return {
            cartId: cart.id,
            items: itemsWithNames.map(item => ({
                id: item.id,
                menuItemId: item.menuItemId,
                name: item.name,
                quantity: item.quantity,
                unitPrice: item.unitPriceSnapshot
            })),
            subtotal,
            deliveryFee,
            taxes,
            total
        };
    }
};
exports.GetCartUseCase = GetCartUseCase;
exports.GetCartUseCase = GetCartUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(CartRepository_port_1.CART_REPOSITORY)),
    __param(1, (0, typeorm_1.InjectRepository)(menuitem_orm_1.MenuItemOrm)),
    __metadata("design:paramtypes", [Object, typeorm_2.Repository])
], GetCartUseCase);
//# sourceMappingURL=GetCart.usecase.js.map