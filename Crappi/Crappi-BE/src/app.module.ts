import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AuthModule } from "./auth/auth.module";
import { AuthGuardsModule } from "./core/auth/auth-guards.module";
import { UsersModule } from "./users/users.module";
import { RestaurantsModule } from "./restaurants/restaurants.module";
import { CartModule } from "./cart/cart.module";
import { OrdersModule } from "./orders/orders.module";
import { WalletModule } from "./wallet/wallet.module";
import { DriversModule } from "./drivers/drivers.module";
import { AddressesModule } from "./addresses/addresses.module";
@Module({
    imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        TypeOrmModule.forRootAsync({
            inject: [ConfigService],
            useFactory: (cfg: ConfigService) => ({
                type: "postgres",
                url: cfg.get<string>("DATABASE_URL"),
                autoLoadEntities: true,
                synchronize: true
            })
        }),
        AuthModule,
        AuthGuardsModule,
        UsersModule,
        RestaurantsModule,
        CartModule,
        OrdersModule,
        WalletModule,
        DriversModule,
        AddressesModule
    ]
})
export class AppModule {
}
