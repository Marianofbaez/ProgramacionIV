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
exports.CartTypeOrmRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const Cart_orm_entity_1 = require("./Cart.orm-entity");
const CartItem_orm_entity_1 = require("./CartItem.orm-entity");
const Cart_1 = require("../../domain/entities/Cart");
let CartTypeOrmRepository = class CartTypeOrmRepository {
    constructor(cartRepo, itemRepo) {
        this.cartRepo = cartRepo;
        this.itemRepo = itemRepo;
    }
    async findByUserId(userId) {
        const cartOrm = await this.cartRepo.findOne({ where: { userId } });
        if (!cartOrm)
            return null;
        const itemsOrm = await this.itemRepo.find({ where: { cartId: cartOrm.id } });
        return new Cart_1.Cart(cartOrm.id, cartOrm.userId, itemsOrm.map(this.itemToDomain));
    }
    async createCart(userId) {
        const created = this.cartRepo.create({ userId });
        const saved = await this.cartRepo.save(created);
        return new Cart_1.Cart(saved.id, saved.userId, []);
    }
    async addItem(item) {
        const toCreate = this.itemRepo.create({
            cartId: item.cartId,
            menuItemId: item.menuItemId,
            quantity: item.quantity,
            unitPriceSnapshot: item.unitPriceSnapshot
        });
        const saved = await this.itemRepo.save(toCreate);
        return this.itemToDomain(saved);
    }
    async updateItem(id, patch) {
        await this.itemRepo.update(id, patch);
        const updated = await this.itemRepo.findOne({ where: { id } });
        return updated ? this.itemToDomain(updated) : null;
    }
    async listItems(cartId) {
        const items = await this.itemRepo.find({ where: { cartId } });
        return items.map(this.itemToDomain);
    }
    async clearCart(cartId) {
        await this.itemRepo.delete({ cartId });
    }
    itemToDomain(orm) {
        return new Cart_1.CartItem(orm.id, orm.cartId, orm.menuItemId, orm.quantity, orm.unitPriceSnapshot);
    }
};
exports.CartTypeOrmRepository = CartTypeOrmRepository;
exports.CartTypeOrmRepository = CartTypeOrmRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(Cart_orm_entity_1.CartOrm)),
    __param(1, (0, typeorm_1.InjectRepository)(CartItem_orm_entity_1.CartItemOrm)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], CartTypeOrmRepository);
//# sourceMappingURL=CartTypeOrmRepository.js.map