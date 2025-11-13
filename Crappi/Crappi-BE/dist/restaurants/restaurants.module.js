"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RestaurantsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const restaurants_controller_1 = require("./infra/restaurants.controller");
const vendor_menu_controller_1 = require("./infra/vendor-menu.controller");
const restaurant_orm_1 = require("./infra/restaurant.orm");
const menuitem_orm_1 = require("./infra/menuitem.orm");
const RestaurantTypeOrmRepository_1 = require("./infra/typeorm/RestaurantTypeOrmRepository");
const RestaurantRepository_port_1 = require("./domain/repositories/RestaurantRepository.port");
const auth_module_1 = require("../auth/auth.module");
const orders_module_1 = require("../orders/orders.module");
let RestaurantsModule = class RestaurantsModule {
};
exports.RestaurantsModule = RestaurantsModule;
exports.RestaurantsModule = RestaurantsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([restaurant_orm_1.RestaurantOrm, menuitem_orm_1.MenuItemOrm]),
            (0, common_1.forwardRef)(() => auth_module_1.AuthModule),
            (0, common_1.forwardRef)(() => orders_module_1.OrdersModule)
        ],
        controllers: [restaurants_controller_1.RestaurantsController, vendor_menu_controller_1.VendorMenuController],
        providers: [
            { provide: RestaurantRepository_port_1.RESTAURANT_REPOSITORY, useClass: RestaurantTypeOrmRepository_1.RestaurantTypeOrmRepository }
        ],
        exports: [RestaurantRepository_port_1.RESTAURANT_REPOSITORY]
    })
], RestaurantsModule);
//# sourceMappingURL=restaurants.module.js.map