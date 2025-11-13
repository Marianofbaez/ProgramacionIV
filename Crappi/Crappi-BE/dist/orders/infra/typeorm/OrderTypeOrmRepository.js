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
exports.OrderTypeOrmRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const Order_orm_entity_1 = require("./Order.orm-entity");
const OrderItem_orm_entity_1 = require("./OrderItem.orm-entity");
const Order_1 = require("../../domain/entities/Order");
let OrderTypeOrmRepository = class OrderTypeOrmRepository {
    constructor(orderRepo, itemRepo) {
        this.orderRepo = orderRepo;
        this.itemRepo = itemRepo;
    }
    async createOrder(order, items) {
        const created = this.orderRepo.create({
            id: order.id,
            userId: order.userId,
            restaurantId: order.restaurantId,
            addressSnapshot: order.addressSnapshot,
            status: order.status,
            total: order.total,
            driverId: order.driverId
        });
        const saved = await this.orderRepo.save(created);
        for (const item of items) {
            await this.itemRepo.save(this.itemRepo.create({
                id: item.id,
                orderId: saved.id,
                menuItemId: item.menuItemId,
                nameSnapshot: item.nameSnapshot,
                unitPriceSnapshot: item.unitPriceSnapshot,
                quantity: item.quantity
            }));
        }
        return this.toDomain(saved);
    }
    async findById(id) {
        const orderOrm = await this.orderRepo.findOne({ where: { id } });
        if (!orderOrm)
            return null;
        const itemsOrm = await this.itemRepo.find({ where: { orderId: id } });
        const domain = this.toDomain(orderOrm);
        return Object.assign(domain, { items: itemsOrm.map(this.itemToDomain.bind(this)) });
    }
    async findByUser(userId) {
        const ordersOrm = await this.orderRepo.find({ where: { userId } });
        return ordersOrm.map(this.toDomain);
    }
    async findByRestaurantId(restaurantId) {
        const ordersOrm = await this.orderRepo.find({ where: { restaurantId } });
        return ordersOrm.map(this.toDomain);
    }
    async findByStatus(status) {
        const ordersOrm = await this.orderRepo.find({ where: { status } });
        return ordersOrm.map(this.toDomain);
    }
    async findByDriverIdAndStatus(driverId, status) {
        const ordersOrm = await this.orderRepo.find({ where: { driverId, status } });
        return ordersOrm.map(this.toDomain);
    }
    async save(order) {
        await this.orderRepo.update(order.id, {
            status: order.status,
            driverId: order.driverId,
            total: order.total
        });
        const updated = await this.orderRepo.findOne({ where: { id: order.id } });
        return this.toDomain(updated);
    }
    toDomain(orm) {
        return new Order_1.Order(orm.id, orm.userId, orm.restaurantId, orm.addressSnapshot, orm.status, orm.total, orm.driverId, orm.createdAt);
    }
    itemToDomain(orm) {
        return new Order_1.OrderItem(orm.id, orm.orderId, orm.menuItemId, orm.nameSnapshot, orm.unitPriceSnapshot, orm.quantity);
    }
};
exports.OrderTypeOrmRepository = OrderTypeOrmRepository;
exports.OrderTypeOrmRepository = OrderTypeOrmRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(Order_orm_entity_1.OrderOrm)),
    __param(1, (0, typeorm_1.InjectRepository)(OrderItem_orm_entity_1.OrderItemOrm)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], OrderTypeOrmRepository);
//# sourceMappingURL=OrderTypeOrmRepository.js.map