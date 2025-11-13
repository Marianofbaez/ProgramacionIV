import { Module, forwardRef } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { OrdersController } from "./infra/controllers/orders.controller";
import { OrderOrm } from "./infra/typeorm/Order.orm-entity";
import { OrderItemOrm } from "./infra/typeorm/OrderItem.orm-entity";
import { MenuItemOrm } from "../restaurants/infra/menuitem.orm";
import { ORDER_REPOSITORY } from "./domain/repositories/OrderRepository.port";
import { OrderTypeOrmRepository } from "./infra/typeorm/OrderTypeOrmRepository";
import { OrderDomainService } from "./domain/services/OrderDomainService";
import { CheckoutOrderUseCase } from "./app/use-cases/CheckoutOrder.usecase";
import { GetMyOrdersUseCase } from "./app/use-cases/GetMyOrders.usecase";
import { GetOrderByIdUseCase } from "./app/use-cases/GetOrderById.usecase";
import { GetRestaurantOrdersUseCase } from "./app/use-cases/GetRestaurantOrders.usecase";
import { AdvanceOrderStatusUseCase } from "./app/use-cases/AdvanceOrderStatus.usecase";
import { CartModule } from "../cart/cart.module";
import { AddressesModule } from "../addresses/addresses.module";
import { WalletModule } from "../wallet/wallet.module";
@Module({
    imports: [
        TypeOrmModule.forFeature([OrderOrm, OrderItemOrm, MenuItemOrm]),
        forwardRef(() => CartModule),
        AddressesModule,
        forwardRef(() => WalletModule)
    ],
    controllers: [OrdersController],
    providers: [
        { provide: ORDER_REPOSITORY, useClass: OrderTypeOrmRepository },
        OrderDomainService,
        CheckoutOrderUseCase,
        GetMyOrdersUseCase,
        GetOrderByIdUseCase,
        GetRestaurantOrdersUseCase,
        AdvanceOrderStatusUseCase
    ],
    exports: [ORDER_REPOSITORY, GetRestaurantOrdersUseCase]
})
export class OrdersModule {
}
