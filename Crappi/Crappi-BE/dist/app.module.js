"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const auth_module_1 = require("./auth/auth.module");
const auth_guards_module_1 = require("./core/auth/auth-guards.module");
const users_module_1 = require("./users/users.module");
const restaurants_module_1 = require("./restaurants/restaurants.module");
const cart_module_1 = require("./cart/cart.module");
const orders_module_1 = require("./orders/orders.module");
const wallet_module_1 = require("./wallet/wallet.module");
const drivers_module_1 = require("./drivers/drivers.module");
const addresses_module_1 = require("./addresses/addresses.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            typeorm_1.TypeOrmModule.forRootAsync({
                inject: [config_1.ConfigService],
                useFactory: (cfg) => ({
                    type: "postgres",
                    url: cfg.get("DATABASE_URL"),
                    autoLoadEntities: true,
                    synchronize: true
                })
            }),
            auth_module_1.AuthModule,
            auth_guards_module_1.AuthGuardsModule,
            users_module_1.UsersModule,
            restaurants_module_1.RestaurantsModule,
            cart_module_1.CartModule,
            orders_module_1.OrdersModule,
            wallet_module_1.WalletModule,
            drivers_module_1.DriversModule,
            addresses_module_1.AddressesModule
        ]
    })
], AppModule);
//# sourceMappingURL=app.module.js.map