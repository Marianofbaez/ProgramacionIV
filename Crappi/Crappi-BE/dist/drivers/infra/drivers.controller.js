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
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const driverprofile_orm_1 = require("./driverprofile.orm");
const order_orm_1 = require("../../orders/infra/order.orm");
function devDriverId() { return 'demo-driver-1'; }
let DriversController = class DriversController {
    constructor(drvRepo, orderRepo) {
        this.drvRepo = drvRepo;
        this.orderRepo = orderRepo;
    }
    async toggle(body) {
        let p = await this.drvRepo.findOne({ where: { userId: devDriverId() } });
        if (!p)
            p = await this.drvRepo.save(this.drvRepo.create({ userId: devDriverId(), isAvailable: false }));
        await this.drvRepo.update(p.id, { isAvailable: body.isAvailable });
        return this.drvRepo.findOne({ where: { id: p.id } });
    }
    async available(status = 'READY_FOR_PICKUP') {
        return this.orderRepo.find({ where: { status: status } });
    }
    async accept(id) {
        await this.orderRepo.update(id, { driverId: devDriverId(), status: 'PICKED_UP' });
        return this.orderRepo.findOne({ where: { id } });
    }
    async setStatus(id, body) {
        await this.orderRepo.update(id, { status: body.status });
        return this.orderRepo.findOne({ where: { id } });
    }
    async earnings() {
        const delivered = await this.orderRepo.find({ where: { driverId: devDriverId(), status: 'DELIVERED' } });
        const total = delivered.reduce((s, o) => s + o.total * 0.2, 0);
        return { driverId: devDriverId(), count: delivered.length, total: +total.toFixed(2) };
    }
};
exports.DriversController = DriversController;
__decorate([
    (0, common_1.Patch)('availability'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DriversController.prototype, "toggle", null);
__decorate([
    (0, common_1.Get)('orders/available'),
    __param(0, (0, common_1.Query)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], DriversController.prototype, "available", null);
__decorate([
    (0, common_1.Post)('orders/:id/accept'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], DriversController.prototype, "accept", null);
__decorate([
    (0, common_1.Patch)('orders/:id/status'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], DriversController.prototype, "setStatus", null);
__decorate([
    (0, common_1.Get)('earnings'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DriversController.prototype, "earnings", null);
exports.DriversController = DriversController = __decorate([
    (0, common_1.Controller)('driver'),
    __param(0, (0, typeorm_1.InjectRepository)(driverprofile_orm_1.DriverProfileOrm)),
    __param(1, (0, typeorm_1.InjectRepository)(order_orm_1.OrderOrm)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], DriversController);
//# sourceMappingURL=drivers.controller.js.map