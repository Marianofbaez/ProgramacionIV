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
exports.DeleteCartItemUseCase = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const CartItem_orm_entity_1 = require("../../infra/typeorm/CartItem.orm-entity");
const Cart_orm_entity_1 = require("../../infra/typeorm/Cart.orm-entity");
let DeleteCartItemUseCase = class DeleteCartItemUseCase {
    constructor(itemRepo, cartRepoOrm) {
        this.itemRepo = itemRepo;
        this.cartRepoOrm = cartRepoOrm;
    }
    async execute(itemId, userId) {
        const item = await this.itemRepo.findOne({
            where: { id: itemId }
        });
        if (!item) {
            throw new common_1.NotFoundException("Cart item not found");
        }
        const cart = await this.cartRepoOrm.findOne({ where: { id: item.cartId } });
        if (!cart || cart.userId !== userId) {
            throw new common_1.ForbiddenException("You do not have permission to delete this cart item");
        }
        await this.itemRepo.delete(itemId);
        return { success: true };
    }
};
exports.DeleteCartItemUseCase = DeleteCartItemUseCase;
exports.DeleteCartItemUseCase = DeleteCartItemUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(CartItem_orm_entity_1.CartItemOrm)),
    __param(1, (0, typeorm_1.InjectRepository)(Cart_orm_entity_1.CartOrm)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], DeleteCartItemUseCase);
//# sourceMappingURL=DeleteCartItem.usecase.js.map