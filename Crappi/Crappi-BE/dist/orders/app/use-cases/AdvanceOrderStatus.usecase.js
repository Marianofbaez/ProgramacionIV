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
exports.AdvanceOrderStatusUseCase = void 0;
const common_1 = require("@nestjs/common");
const OrderRepository_port_1 = require("../../domain/repositories/OrderRepository.port");
let AdvanceOrderStatusUseCase = class AdvanceOrderStatusUseCase {
    constructor(orderRepo) {
        this.orderRepo = orderRepo;
    }
    async execute(orderId, action) {
        const order = await this.orderRepo.findById(orderId);
        if (!order) {
            throw new common_1.NotFoundException("Order not found");
        }
        switch (action) {
            case "accept":
                order.accept();
                break;
            case "prepare":
                order.startPreparing();
                break;
            case "ready":
                order.markAsReadyForPickup();
                break;
            default:
                throw new Error("Invalid action");
        }
        return this.orderRepo.save(order);
    }
};
exports.AdvanceOrderStatusUseCase = AdvanceOrderStatusUseCase;
exports.AdvanceOrderStatusUseCase = AdvanceOrderStatusUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(OrderRepository_port_1.ORDER_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], AdvanceOrderStatusUseCase);
//# sourceMappingURL=AdvanceOrderStatus.usecase.js.map