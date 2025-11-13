import { Module, forwardRef } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { WalletController } from "./infra/controllers/wallet.controller";
import { PaymentOrm } from "./infra/typeorm/Payment.orm-entity";
import { PAYMENT_REPOSITORY } from "./domain/repositories/PaymentRepository.port";
import { PaymentTypeOrmRepository } from "./infra/typeorm/PaymentTypeOrmRepository";
import { WalletDomainService } from "./domain/services/WalletDomainService";
import { GetBalanceUseCase } from "./app/use-cases/GetBalance.usecase";
import { HoldFundsUseCase } from "./app/use-cases/HoldFunds.usecase";
import { CaptureFundsUseCase } from "./app/use-cases/CaptureFunds.usecase";
import { ReleaseFundsUseCase } from "./app/use-cases/ReleaseFunds.usecase";
import { OrdersModule } from "../orders/orders.module";
@Module({
    imports: [
        TypeOrmModule.forFeature([PaymentOrm]),
        forwardRef(() => OrdersModule)
    ],
    controllers: [WalletController],
    providers: [
        { provide: PAYMENT_REPOSITORY, useClass: PaymentTypeOrmRepository },
        WalletDomainService,
        GetBalanceUseCase,
        HoldFundsUseCase,
        CaptureFundsUseCase,
        ReleaseFundsUseCase
    ],
    exports: [PAYMENT_REPOSITORY, WalletDomainService]
})
export class WalletModule {
}
