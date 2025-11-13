"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DriversModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const driver_controller_1 = require("./infra/controllers/driver.controller");
const DriverProfile_orm_entity_1 = require("./infra/typeorm/DriverProfile.orm-entity");
const DriverRepository_port_1 = require("./domain/repositories/DriverRepository.port");
const DriverTypeOrmRepository_1 = require("./infra/typeorm/DriverTypeOrmRepository");
const orders_module_1 = require("../orders/orders.module");
const ToggleAvailability_usecase_1 = require("./app/use-cases/ToggleAvailability.usecase");
const ListAvailableOrders_usecase_1 = require("./app/use-cases/ListAvailableOrders.usecase");
const ListMyAcceptedOrders_usecase_1 = require("./app/use-cases/ListMyAcceptedOrders.usecase");
const AcceptOrder_usecase_1 = require("./app/use-cases/AcceptOrder.usecase");
const DriverSetStatus_usecase_1 = require("./app/use-cases/DriverSetStatus.usecase");
const GetEarnings_usecase_1 = require("./app/use-cases/GetEarnings.usecase");
const GetDeliveredOrdersHistory_usecase_1 = require("./app/use-cases/GetDeliveredOrdersHistory.usecase");
let DriversModule = class DriversModule {
};
exports.DriversModule = DriversModule;
exports.DriversModule = DriversModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([DriverProfile_orm_entity_1.DriverProfileOrm]),
            orders_module_1.OrdersModule
        ],
        controllers: [driver_controller_1.DriversController],
        providers: [
            { provide: DriverRepository_port_1.DRIVER_REPOSITORY, useClass: DriverTypeOrmRepository_1.DriverTypeOrmRepository },
            ToggleAvailability_usecase_1.ToggleAvailabilityUseCase,
            ListAvailableOrders_usecase_1.ListAvailableOrdersUseCase,
            ListMyAcceptedOrders_usecase_1.ListMyAcceptedOrdersUseCase,
            AcceptOrder_usecase_1.AcceptOrderUseCase,
            DriverSetStatus_usecase_1.DriverSetStatusUseCase,
            GetEarnings_usecase_1.GetEarningsUseCase,
            GetDeliveredOrdersHistory_usecase_1.GetDeliveredOrdersHistoryUseCase
        ],
        exports: [DriverRepository_port_1.DRIVER_REPOSITORY]
    })
], DriversModule);
//# sourceMappingURL=drivers.module.js.map