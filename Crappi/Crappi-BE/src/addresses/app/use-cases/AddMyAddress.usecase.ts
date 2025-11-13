import { Inject, Injectable } from "@nestjs/common";
import { ADDRESS_REPOSITORY, AddressRepository } from "../../domain/repositories/AddressRepository.port";
import { Address } from "../../domain/entities/Address";
import { v4 as uuidv4 } from "uuid";
import { AddAddressDto } from "../dtos/add-address.dto";
@Injectable()
export class AddMyAddressUseCase {
    constructor(
    @Inject(ADDRESS_REPOSITORY)
    private readonly addressRepo: AddressRepository) { }
    async execute(userId: string, dto: AddAddressDto) {
        if (dto.isDefault) {
            await this.addressRepo.unmarkAllAsDefault(userId);
        }
        const newAddress = new Address(uuidv4(), userId, dto.label, dto.street, dto.city, !!dto.isDefault, dto.lat, dto.lng);
        return this.addressRepo.save(newAddress);
    }
}
