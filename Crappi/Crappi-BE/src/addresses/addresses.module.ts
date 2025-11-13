import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AddressOrm } from "./infra/typeorm/Address.orm-entity";
import { AddressesController } from "./infra/controllers/addresses.controller";
import { ADDRESS_REPOSITORY } from "./domain/repositories/AddressRepository.port";
import { AddressTypeOrmRepository } from "./infra/typeorm/AddressTypeOrmRepository";
import { ListMyAddressesUseCase } from "./app/use-cases/ListMyAddresses.usecase";
import { AddMyAddressUseCase } from "./app/use-cases/AddMyAddress.usecase";
@Module({
    imports: [
        TypeOrmModule.forFeature([AddressOrm])
    ],
    controllers: [AddressesController],
    providers: [
        { provide: ADDRESS_REPOSITORY, useClass: AddressTypeOrmRepository },
        ListMyAddressesUseCase,
        AddMyAddressUseCase
    ],
    exports: [ADDRESS_REPOSITORY]
})
export class AddressesModule {
}
