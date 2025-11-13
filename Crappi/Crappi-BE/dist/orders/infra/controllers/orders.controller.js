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
const CheckoutOrder_usecase_1 = require("../../app/use-cases/CheckoutOrder.usecase");
const GetMyOrders_usecase_1 = require("../../app/use-cases/GetMyOrders.usecase");
const GetOrderById_usecase_1 = require("../../app/use-cases/GetOrderById.usecase");
const AdvanceOrderStatus_usecase_1 = require("../../app/use-cases/AdvanceOrderStatus.usecase");
const checkout_dto_1 = require("../../app/dtos/checkout.dto");
const auth_1 = require("../../../core/auth");
let OrdersController = class OrdersController {
    constructor(checkoutOrderUseCase, getMyOrdersUseCase, getOrderByIdUseCase, advanceOrderStatusUseCase) {
        this.checkoutOrderUseCase = checkoutOrderUseCase;
        this.getMyOrdersUseCase = getMyOrdersUseCase;
        this.getOrderByIdUseCase = getOrderByIdUseCase;
        this.advanceOrderStatusUseCase = advanceOrderStatusUseCase;
    }
    async checkout(req, dto) {
        const userId = req.user.sub;
        return this.checkoutOrderUseCase.execute(userId, dto);
    }
    async getMyOrders(req) {
        const userId = req.user.sub;
        return this.getMyOrdersUseCase.execute(userId);
    }
    async getOrderById(req, id) {
        const userId = req.user.sub;
        return this.getOrderByIdUseCase.execute(id, userId);
    }
    async advanceStatus(id, body) {
        return this.advanceOrderStatusUseCase.execute(id, body.action);
    }
};
exports.OrdersController = OrdersController;
__decorate([
    (0, common_1.Post)("checkout"),
    (0, common_1.UseGuards)(auth_1.RolesGuard),
    (0, auth_1.Roles)("BUYER"),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, checkout_dto_1.CheckoutDto]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "checkout", null);
__decorate([
    (0, common_1.Get)("my"),
    (0, common_1.UseGuards)(auth_1.RolesGuard),
    (0, auth_1.Roles)("BUYER"),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "getMyOrders", null);
__decorate([
    (0, common_1.Get)(":id"),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "getOrderById", null);
__decorate([
    (0, common_1.Patch)(":id/status"),
    (0, common_1.UseGuards)(auth_1.RolesGuard),
    (0, auth_1.Roles)("VENDOR"),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "advanceStatus", null);
exports.OrdersController = OrdersController = __decorate([
    (0, common_1.Controller)("orders"),
    (0, common_1.UseGuards)(auth_1.JwtAuthGuard),
    __metadata("design:paramtypes", [CheckoutOrder_usecase_1.CheckoutOrderUseCase, GetMyOrders_usecase_1.GetMyOrdersUseCase, GetOrderById_usecase_1.GetOrderByIdUseCase, AdvanceOrderStatus_usecase_1.AdvanceOrderStatusUseCase])
], OrdersController);
//# sourceMappingURL=orders.controller.js.map