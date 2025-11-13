"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const orders_controller_1 = require("./infra/controllers/orders.controller");
const Order_orm_entity_1 = require("./infra/typeorm/Order.orm-entity");
const OrderItem_orm_entity_1 = require("./infra/typeorm/OrderItem.orm-entity");
const menuitem_orm_1 = require("../restaurants/infra/menuitem.orm");
const OrderRepository_port_1 = require("./domain/repositories/OrderRepository.port");
const OrderTypeOrmRepository_1 = require("./infra/typeorm/OrderTypeOrmRepository");
const OrderDomainService_1 = require("./domain/services/OrderDomainService");
const CheckoutOrder_usecase_1 = require("./app/use-cases/CheckoutOrder.usecase");
const GetMyOrders_usecase_1 = require("./app/use-cases/GetMyOrders.usecase");
const GetOrderById_usecase_1 = require("./app/use-cases/GetOrderById.usecase");
const GetRestaurantOrders_usecase_1 = require("./app/use-cases/GetRestaurantOrders.usecase");
const AdvanceOrderStatus_usecase_1 = require("./app/use-cases/AdvanceOrderStatus.usecase");
const cart_module_1 = require("../cart/cart.module");
const addresses_module_1 = require("../addresses/addresses.module");
const wallet_module_1 = require("../wallet/wallet.module");
let OrdersModule = class OrdersModule {
};
exports.OrdersModule = OrdersModule;
exports.OrdersModule = OrdersModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([Order_orm_entity_1.OrderOrm, OrderItem_orm_entity_1.OrderItemOrm, menuitem_orm_1.MenuItemOrm]),
            (0, common_1.forwardRef)(() => cart_module_1.CartModule),
            addresses_module_1.AddressesModule,
            (0, common_1.forwardRef)(() => wallet_module_1.WalletModule)
        ],
        controllers: [orders_controller_1.OrdersController],
        providers: [
            { provide: OrderRepository_port_1.ORDER_REPOSITORY, useClass: OrderTypeOrmRepository_1.OrderTypeOrmRepository },
            OrderDomainService_1.OrderDomainService,
            CheckoutOrder_usecase_1.CheckoutOrderUseCase,
            GetMyOrders_usecase_1.GetMyOrdersUseCase,
            GetOrderById_usecase_1.GetOrderByIdUseCase,
            GetRestaurantOrders_usecase_1.GetRestaurantOrdersUseCase,
            AdvanceOrderStatus_usecase_1.AdvanceOrderStatusUseCase
        ],
        exports: [OrderRepository_port_1.ORDER_REPOSITORY, GetRestaurantOrders_usecase_1.GetRestaurantOrdersUseCase]
    })
], OrdersModule);
//# sourceMappingURL=orders.module.js.map