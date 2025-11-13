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
exports.GetDeliveredOrdersHistoryUseCase = void 0;
const common_1 = require("@nestjs/common");
const OrderRepository_port_1 = require("../../../orders/domain/repositories/OrderRepository.port");
let GetDeliveredOrdersHistoryUseCase = class GetDeliveredOrdersHistoryUseCase {
    constructor(orderRepo) {
        this.orderRepo = orderRepo;
    }
    async execute(driverId) {
        const deliveredOrders = await this.orderRepo.findByDriverIdAndStatus(driverId, "DELIVERED");
        const ordersWithDetails = await Promise.all(deliveredOrders.map(async (order) => {
            const orderWithItems = await this.orderRepo.findById(order.id);
            return {
                id: order.id,
                orderId: order.id,
                total: order.total,
                earnings: order.total * 0.2,
                completedAt: order.createdAt,
                items: orderWithItems?.items || [],
                restaurantId: order.restaurantId,
                userId: order.userId
            };
        }));
        return ordersWithDetails.sort((a, b) => {
            const dateA = a.completedAt ? new Date(a.completedAt).getTime() : 0;
            const dateB = b.completedAt ? new Date(b.completedAt).getTime() : 0;
            return dateB - dateA;
        });
    }
};
exports.GetDeliveredOrdersHistoryUseCase = GetDeliveredOrdersHistoryUseCase;
exports.GetDeliveredOrdersHistoryUseCase = GetDeliveredOrdersHistoryUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(OrderRepository_port_1.ORDER_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], GetDeliveredOrdersHistoryUseCase);
//# sourceMappingURL=GetDeliveredOrdersHistory.usecase.js.map