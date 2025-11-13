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
exports.OrdersController = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const order_orm_1 = require("./order.orm");
const orderitem_orm_1 = require("./orderitem.orm");
const payment_orm_1 = require("./payment.orm");
const cart_orm_1 = require("../../cart/infra/cart.orm");
const cartitem_orm_1 = require("../../cart/infra/cartitem.orm");
const address_orm_1 = require("../../addresses/infra/address.orm");
const menuitem_orm_1 = require("../../restaurants/infra/menuitem.orm");
class CheckoutDto {
}
function devUserId() { return 'demo-buyer-1'; }
let OrdersController = class OrdersController {
    constructor(orderRepo, itemRepo, payRepo, cartRepo, cartItemRepo, addrRepo, menuRepo) {
        this.orderRepo = orderRepo;
        this.itemRepo = itemRepo;
        this.payRepo = payRepo;
        this.cartRepo = cartRepo;
        this.cartItemRepo = cartItemRepo;
        this.addrRepo = addrRepo;
        this.menuRepo = menuRepo;
    }
    async checkout(dto) {
        const userId = devUserId();
        const cart = await this.cartRepo.findOne({ where: { userId } });
        if (!cart)
            return { error: 'Cart not found' };
        const items = await this.cartItemRepo.find({ where: { cartId: cart.id } });
        if (!items.length)
            return { error: 'Cart is empty' };
        const addr = await this.addrRepo.findOne({ where: { id: dto.addressId, userId } });
        if (!addr)
            return { error: 'Address not found' };
        const order = await this.orderRepo.save(this.orderRepo.create({
            userId, restaurantId: dto.restaurantId, addressSnapshot: addr, status: 'PLACED', total: 0
        }));
        let total = 0;
        for (const it of items) {
            const mi = await this.menuRepo.findOne({ where: { id: it.menuItemId } });
            const price = it.unitPriceSnapshot;
            total += price * it.quantity;
            await this.itemRepo.save(this.itemRepo.create({
                orderId: order.id,
                menuItemId: it.menuItemId,
                nameSnapshot: mi?.name || 'item',
                unitPriceSnapshot: price,
                quantity: it.quantity
            }));
        }
        const deliveryFee = 1.99;
        const taxes = +(total * 0.105).toFixed(2);
        total = +(total + deliveryFee + taxes).toFixed(2);
        await this.orderRepo.update(order.id, { total });
        await this.payRepo.save(this.payRepo.create({
            orderId: order.id,
            amount: total,
            status: 'AUTHORIZED',
            provider: 'MOCK',
            trace: `AUTH-${order.id}`
        }));
        await this.cartItemRepo.delete({ cartId: cart.id });
        const created = await this.orderRepo.findOne({ where: { id: order.id } });
        return created;
    }
    async my() {
        return this.orderRepo.find({ where: { userId: devUserId() } });
    }
    async byId(id) {
        const order = await this.orderRepo.findOne({ where: { id } });
        if (!order)
            return { error: 'Not found' };
        const items = await this.itemRepo.find({ where: { orderId: id } });
        return { ...order, items };
    }
};
exports.OrdersController = OrdersController;
__decorate([
    (0, common_1.Post)('checkout'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CheckoutDto]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "checkout", null);
__decorate([
    (0, common_1.Get)('my'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "my", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "byId", null);
exports.OrdersController = OrdersController = __decorate([
    (0, common_1.Controller)('orders'),
    __param(0, (0, typeorm_1.InjectRepository)(order_orm_1.OrderOrm)),
    __param(1, (0, typeorm_1.InjectRepository)(orderitem_orm_1.OrderItemOrm)),
    __param(2, (0, typeorm_1.InjectRepository)(payment_orm_1.PaymentOrm)),
    __param(3, (0, typeorm_1.InjectRepository)(cart_orm_1.CartOrm)),
    __param(4, (0, typeorm_1.InjectRepository)(cartitem_orm_1.CartItemOrm)),
    __param(5, (0, typeorm_1.InjectRepository)(address_orm_1.AddressOrm)),
    __param(6, (0, typeorm_1.InjectRepository)(menuitem_orm_1.MenuItemOrm)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], OrdersController);
//# sourceMappingURL=orders.controller.js.map