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
exports.ListMyAcceptedOrdersUseCase = void 0;
const common_1 = require("@nestjs/common");
const OrderRepository_port_1 = require("../../../orders/domain/repositories/OrderRepository.port");
let ListMyAcceptedOrdersUseCase = class ListMyAcceptedOrdersUseCase {
    constructor(orderRepo) {
        this.orderRepo = orderRepo;
    }
    async execute(driverId) {
        const acceptedStatuses = ["PICKED_UP", "ON_THE_WAY"];
        const allOrders = await Promise.all(acceptedStatuses.map(status => this.orderRepo.findByStatus(status)));
        const myOrders = allOrders
            .flat()
            .filter(order => order.driverId === driverId);
        return myOrders;
    }
};
exports.ListMyAcceptedOrdersUseCase = ListMyAcceptedOrdersUseCase;
exports.ListMyAcceptedOrdersUseCase = ListMyAcceptedOrdersUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(OrderRepository_port_1.ORDER_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], ListMyAcceptedOrdersUseCase);
//# sourceMappingURL=ListMyAcceptedOrders.usecase.js.map