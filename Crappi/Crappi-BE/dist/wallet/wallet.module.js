"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WalletModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const wallet_controller_1 = require("./infra/controllers/wallet.controller");
const Payment_orm_entity_1 = require("./infra/typeorm/Payment.orm-entity");
const PaymentRepository_port_1 = require("./domain/repositories/PaymentRepository.port");
const PaymentTypeOrmRepository_1 = require("./infra/typeorm/PaymentTypeOrmRepository");
const WalletDomainService_1 = require("./domain/services/WalletDomainService");
const GetBalance_usecase_1 = require("./app/use-cases/GetBalance.usecase");
const HoldFunds_usecase_1 = require("./app/use-cases/HoldFunds.usecase");
const CaptureFunds_usecase_1 = require("./app/use-cases/CaptureFunds.usecase");
const ReleaseFunds_usecase_1 = require("./app/use-cases/ReleaseFunds.usecase");
const orders_module_1 = require("../orders/orders.module");
let WalletModule = class WalletModule {
};
exports.WalletModule = WalletModule;
exports.WalletModule = WalletModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([Payment_orm_entity_1.PaymentOrm]),
            (0, common_1.forwardRef)(() => orders_module_1.OrdersModule)
        ],
        controllers: [wallet_controller_1.WalletController],
        providers: [
            { provide: PaymentRepository_port_1.PAYMENT_REPOSITORY, useClass: PaymentTypeOrmRepository_1.PaymentTypeOrmRepository },
            WalletDomainService_1.WalletDomainService,
            GetBalance_usecase_1.GetBalanceUseCase,
            HoldFunds_usecase_1.HoldFundsUseCase,
            CaptureFunds_usecase_1.CaptureFundsUseCase,
            ReleaseFunds_usecase_1.ReleaseFundsUseCase
        ],
        exports: [PaymentRepository_port_1.PAYMENT_REPOSITORY, WalletDomainService_1.WalletDomainService]
    })
], WalletModule);
//# sourceMappingURL=wallet.module.js.map