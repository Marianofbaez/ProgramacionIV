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
const GetBalance_usecase_1 = require("../../app/use-cases/GetBalance.usecase");
const HoldFunds_usecase_1 = require("../../app/use-cases/HoldFunds.usecase");
const CaptureFunds_usecase_1 = require("../../app/use-cases/CaptureFunds.usecase");
const ReleaseFunds_usecase_1 = require("../../app/use-cases/ReleaseFunds.usecase");
const payment_operation_dto_1 = require("../../app/dtos/payment-operation.dto");
const auth_1 = require("../../../core/auth");
let WalletController = class WalletController {
    constructor(getBalanceUseCase, holdFundsUseCase, captureFundsUseCase, releaseFundsUseCase) {
        this.getBalanceUseCase = getBalanceUseCase;
        this.holdFundsUseCase = holdFundsUseCase;
        this.captureFundsUseCase = captureFundsUseCase;
        this.releaseFundsUseCase = releaseFundsUseCase;
    }
    async getBalance(req) {
        const userId = req.user.sub;
        return this.getBalanceUseCase.execute(userId);
    }
    async hold(req, dto) {
        const userId = req.user.sub;
        return this.holdFundsUseCase.execute(dto.orderId, dto.amount, userId);
    }
    async capture(req, dto) {
        const userId = req.user.sub;
        return this.captureFundsUseCase.execute(dto.orderId, dto.amount, userId);
    }
    async release(req, dto) {
        const userId = req.user.sub;
        return this.releaseFundsUseCase.execute(dto.orderId, dto.amount, userId);
    }
};
exports.WalletController = WalletController;
__decorate([
    (0, common_1.Get)("balance"),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "getBalance", null);
__decorate([
    (0, common_1.Post)("hold"),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, payment_operation_dto_1.PaymentOperationDto]),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "hold", null);
__decorate([
    (0, common_1.Post)("capture"),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, payment_operation_dto_1.PaymentOperationDto]),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "capture", null);
__decorate([
    (0, common_1.Post)("release"),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, payment_operation_dto_1.PaymentOperationDto]),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "release", null);
exports.WalletController = WalletController = __decorate([
    (0, common_1.Controller)("wallet"),
    (0, common_1.UseGuards)(auth_1.JwtAuthGuard),
    __metadata("design:paramtypes", [GetBalance_usecase_1.GetBalanceUseCase, HoldFunds_usecase_1.HoldFundsUseCase, CaptureFunds_usecase_1.CaptureFundsUseCase, ReleaseFunds_usecase_1.ReleaseFundsUseCase])
], WalletController);
//# sourceMappingURL=wallet.controller.js.map