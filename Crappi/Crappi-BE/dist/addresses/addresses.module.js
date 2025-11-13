"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddressesModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const Address_orm_entity_1 = require("./infra/typeorm/Address.orm-entity");
const addresses_controller_1 = require("./infra/controllers/addresses.controller");
const AddressRepository_port_1 = require("./domain/repositories/AddressRepository.port");
const AddressTypeOrmRepository_1 = require("./infra/typeorm/AddressTypeOrmRepository");
const ListMyAddresses_usecase_1 = require("./app/use-cases/ListMyAddresses.usecase");
const AddMyAddress_usecase_1 = require("./app/use-cases/AddMyAddress.usecase");
let AddressesModule = class AddressesModule {
};
exports.AddressesModule = AddressesModule;
exports.AddressesModule = AddressesModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([Address_orm_entity_1.AddressOrm])
        ],
        controllers: [addresses_controller_1.AddressesController],
        providers: [
            { provide: AddressRepository_port_1.ADDRESS_REPOSITORY, useClass: AddressTypeOrmRepository_1.AddressTypeOrmRepository },
            ListMyAddresses_usecase_1.ListMyAddressesUseCase,
            AddMyAddress_usecase_1.AddMyAddressUseCase
        ],
        exports: [AddressRepository_port_1.ADDRESS_REPOSITORY]
    })
], AddressesModule);
//# sourceMappingURL=addresses.module.js.map