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
exports.CartController = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const cart_orm_1 = require("./cart.orm");
const cartitem_orm_1 = require("./cartitem.orm");
const menuitem_orm_1 = require("../../restaurants/infra/menuitem.orm");
class AddItemDto {
}
class PatchItemDto {
}
function devUserId() { return 'demo-buyer-1'; }
let CartController = class CartController {
    constructor(cartRepo, itemRepo, menuRepo) {
        this.cartRepo = cartRepo;
        this.itemRepo = itemRepo;
        this.menuRepo = menuRepo;
    }
    async ensureCart() {
        let cart = await this.cartRepo.findOne({ where: { userId: devUserId() } });
        if (!cart)
            cart = await this.cartRepo.save(this.cartRepo.create({ userId: devUserId() }));
        return cart;
    }
    async add(dto) {
        const cart = await this.ensureCart();
        const mi = await this.menuRepo.findOne({ where: { id: dto.menuItemId } });
        if (!mi)
            return { error: 'Menu item not found' };
        const item = this.itemRepo.create({
            cartId: cart.id,
            menuItemId: mi.id,
            quantity: dto.quantity,
            unitPriceSnapshot: mi.price
        });
        await this.itemRepo.save(item);
        return item;
    }
    async patch(id, dto) {
        await this.itemRepo.update(id, { quantity: dto.quantity });
        return this.itemRepo.findOne({ where: { id } });
    }
    async get() {
        const cart = await this.ensureCart();
        const items = await this.itemRepo.find({ where: { cartId: cart.id } });
        const subtotal = items.reduce((s, it) => s + it.unitPriceSnapshot * it.quantity, 0);
        const deliveryFee = 1.99;
        const taxes = +(subtotal * 0.105).toFixed(2);
        const total = +(subtotal + deliveryFee + taxes).toFixed(2);
        return { cartId: cart.id, items, subtotal, deliveryFee, taxes, total };
    }
};
exports.CartController = CartController;
__decorate([
    (0, common_1.Post)('items'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [AddItemDto]),
    __metadata("design:returntype", Promise)
], CartController.prototype, "add", null);
__decorate([
    (0, common_1.Patch)('items/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, PatchItemDto]),
    __metadata("design:returntype", Promise)
], CartController.prototype, "patch", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CartController.prototype, "get", null);
exports.CartController = CartController = __decorate([
    (0, common_1.Controller)('cart'),
    __param(0, (0, typeorm_1.InjectRepository)(cart_orm_1.CartOrm)),
    __param(1, (0, typeorm_1.InjectRepository)(cartitem_orm_1.CartItemOrm)),
    __param(2, (0, typeorm_1.InjectRepository)(menuitem_orm_1.MenuItemOrm)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], CartController);
//# sourceMappingURL=cart.controller.js.map