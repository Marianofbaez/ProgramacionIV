import { Module, forwardRef } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { RestaurantsController } from "./infra/restaurants.controller";
import { VendorMenuController } from "./infra/vendor-menu.controller";
import { RestaurantOrm } from "./infra/restaurant.orm";
import { MenuItemOrm } from "./infra/menuitem.orm";
import { RestaurantTypeOrmRepository } from "./infra/typeorm/RestaurantTypeOrmRepository";
import { RESTAURANT_REPOSITORY } from "./domain/repositories/RestaurantRepository.port";
import { AuthModule } from "../auth/auth.module";
import { OrdersModule } from "../orders/orders.module";
@Module({
    imports: [
        TypeOrmModule.forFeature([RestaurantOrm, MenuItemOrm]),
        forwardRef(() => AuthModule),
        forwardRef(() => OrdersModule)
    ],
    controllers: [RestaurantsController, VendorMenuController],
    providers: [
        { provide: RESTAURANT_REPOSITORY, useClass: RestaurantTypeOrmRepository }
    ],
    exports: [RESTAURANT_REPOSITORY]
})
export class RestaurantsModule {
}
