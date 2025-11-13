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
exports.WalletController = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const payment_orm_1 = require("../../orders/infra/payment.orm");
function devUserId() { return 'demo-buyer-1'; }
let WalletController = class WalletController {
    constructor(payRepo) {
        this.payRepo = payRepo;
    }
    async balance() {
        return { userId: devUserId(), balance: 100.00 };
    }
    async hold(body) {
        return this.payRepo.save(this.payRepo.create({ orderId: body.orderId, amount: body.amount, status: 'AUTHORIZED', provider: 'MOCK', trace: 'HOLD' }));
    }
    async capture(body) {
        return this.payRepo.save(this.payRepo.create({ orderId: body.orderId, amount: body.amount, status: 'CAPTURED', provider: 'MOCK', trace: 'CAP' }));
    }
    async release(body) {
        return this.payRepo.save(this.payRepo.create({ orderId: body.orderId, amount: body.amount, status: 'RELEASED', provider: 'MOCK', trace: 'REL' }));
    }
};
exports.WalletController = WalletController;
__decorate([
    (0, common_1.Get)('balance'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "balance", null);
__decorate([
    (0, common_1.Post)('hold'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "hold", null);
__decorate([
    (0, common_1.Post)('capture'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "capture", null);
__decorate([
    (0, common_1.Post)('release'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "release", null);
exports.WalletController = WalletController = __decorate([
    (0, common_1.Controller)('wallet'),
    __param(0, (0, typeorm_1.InjectRepository)(payment_orm_1.PaymentOrm)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], WalletController);
//# sourceMappingURL=wallet.controller.js.map