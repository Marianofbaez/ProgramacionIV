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
exports.DriversController = void 0;
const common_1 = require("@nestjs/common");
const ToggleAvailability_usecase_1 = require("../../app/use-cases/ToggleAvailability.usecase");
const ListAvailableOrders_usecase_1 = require("../../app/use-cases/ListAvailableOrders.usecase");
const ListMyAcceptedOrders_usecase_1 = require("../../app/use-cases/ListMyAcceptedOrders.usecase");
const AcceptOrder_usecase_1 = require("../../app/use-cases/AcceptOrder.usecase");
const DriverSetStatus_usecase_1 = require("../../app/use-cases/DriverSetStatus.usecase");
const GetEarnings_usecase_1 = require("../../app/use-cases/GetEarnings.usecase");
const GetDeliveredOrdersHistory_usecase_1 = require("../../app/use-cases/GetDeliveredOrdersHistory.usecase");
const toggle_availability_dto_1 = require("../../app/dtos/toggle-availability.dto");
const set_status_dto_1 = require("../../app/dtos/set-status.dto");
const auth_1 = require("../../../core/auth");
let DriversController = class DriversController {
    constructor(toggleAvailabilityUseCase, listAvailableOrdersUseCase, listMyAcceptedOrdersUseCase, acceptOrderUseCase, driverSetStatusUseCase, getEarningsUseCase, getDeliveredOrdersHistoryUseCase) {
        this.toggleAvailabilityUseCase = toggleAvailabilityUseCase;
        this.listAvailableOrdersUseCase = listAvailableOrdersUseCase;
        this.listMyAcceptedOrdersUseCase = listMyAcceptedOrdersUseCase;
        this.acceptOrderUseCase = acceptOrderUseCase;
        this.driverSetStatusUseCase = driverSetStatusUseCase;
        this.getEarningsUseCase = getEarningsUseCase;
        this.getDeliveredOrdersHistoryUseCase = getDeliveredOrdersHistoryUseCase;
    }
    async toggleAvailability(req, dto) {
        const driverId = req.user.sub;
        return this.toggleAvailabilityUseCase.execute(driverId, dto.isAvailable);
    }
    async listAvailable(status) {
        return this.listAvailableOrdersUseCase.execute(status);
    }
    async listMyAcceptedOrders(req) {
        const driverId = req.user.sub;
        return this.listMyAcceptedOrdersUseCase.execute(driverId);
    }
    async acceptOrder(req, id) {
        const driverId = req.user.sub;
        return this.acceptOrderUseCase.execute(id, driverId);
    }
    async setStatus(id, dto) {
        return this.driverSetStatusUseCase.execute(id, dto.status);
    }
    async getEarnings(req) {
        const driverId = req.user.sub;
        return this.getEarningsUseCase.execute(driverId);
    }
    async getDeliveredOrdersHistory(req) {
        const driverId = req.user.sub;
        return this.getDeliveredOrdersHistoryUseCase.execute(driverId);
    }
};
exports.DriversController = DriversController;
__decorate([
    (0, common_1.Patch)("availability"),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, toggle_availability_dto_1.ToggleAvailabilityDto]),
    __metadata("design:returntype", Promise)
], DriversController.prototype, "toggleAvailability", null);
__decorate([
    (0, common_1.Get)("orders/available"),
    __param(0, (0, common_1.Query)("status")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], DriversController.prototype, "listAvailable", null);
__decorate([
    (0, common_1.Get)("orders/my"),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DriversController.prototype, "listMyAcceptedOrders", null);
__decorate([
    (0, common_1.Post)("orders/:id/accept"),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], DriversController.prototype, "acceptOrder", null);
__decorate([
    (0, common_1.Patch)("orders/:id/status"),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, set_status_dto_1.SetStatusDto]),
    __metadata("design:returntype", Promise)
], DriversController.prototype, "setStatus", null);
__decorate([
    (0, common_1.Get)("earnings"),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DriversController.prototype, "getEarnings", null);
__decorate([
    (0, common_1.Get)("orders/delivered"),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DriversController.prototype, "getDeliveredOrdersHistory", null);
exports.DriversController = DriversController = __decorate([
    (0, common_1.Controller)("driver"),
    (0, common_1.UseGuards)(auth_1.JwtAuthGuard, auth_1.RolesGuard),
    (0, auth_1.Roles)("DRIVER"),
    __metadata("design:paramtypes", [ToggleAvailability_usecase_1.ToggleAvailabilityUseCase, ListAvailableOrders_usecase_1.ListAvailableOrdersUseCase, ListMyAcceptedOrders_usecase_1.ListMyAcceptedOrdersUseCase, AcceptOrder_usecase_1.AcceptOrderUseCase, DriverSetStatus_usecase_1.DriverSetStatusUseCase, GetEarnings_usecase_1.GetEarningsUseCase, GetDeliveredOrdersHistory_usecase_1.GetDeliveredOrdersHistoryUseCase])
], DriversController);
//# sourceMappingURL=driver.controller.js.map