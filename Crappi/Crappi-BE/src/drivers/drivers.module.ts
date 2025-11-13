import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { DriversController } from "./infra/controllers/driver.controller";
import { DriverProfileOrm } from "./infra/typeorm/DriverProfile.orm-entity";
import { DRIVER_REPOSITORY } from "./domain/repositories/DriverRepository.port";
import { DriverTypeOrmRepository } from "./infra/typeorm/DriverTypeOrmRepository";
import { OrdersModule } from "../orders/orders.module";
import { ToggleAvailabilityUseCase } from "./app/use-cases/ToggleAvailability.usecase";
import { ListAvailableOrdersUseCase } from "./app/use-cases/ListAvailableOrders.usecase";
import { ListMyAcceptedOrdersUseCase } from "./app/use-cases/ListMyAcceptedOrders.usecase";
import { AcceptOrderUseCase } from "./app/use-cases/AcceptOrder.usecase";
import { DriverSetStatusUseCase } from "./app/use-cases/DriverSetStatus.usecase";
import { GetEarningsUseCase } from "./app/use-cases/GetEarnings.usecase";
import { GetDeliveredOrdersHistoryUseCase } from "./app/use-cases/GetDeliveredOrdersHistory.usecase";
@Module({
    imports: [
        TypeOrmModule.forFeature([DriverProfileOrm]),
        OrdersModule
    ],
    controllers: [DriversController],
    providers: [
        { provide: DRIVER_REPOSITORY, useClass: DriverTypeOrmRepository },
        ToggleAvailabilityUseCase,
        ListAvailableOrdersUseCase,
        ListMyAcceptedOrdersUseCase,
        AcceptOrderUseCase,
        DriverSetStatusUseCase,
        GetEarningsUseCase,
        GetDeliveredOrdersHistoryUseCase
    ],
    exports: [DRIVER_REPOSITORY]
})
export class DriversModule {
}
