import { Inject, Injectable } from "@nestjs/common";
import { ADDRESS_REPOSITORY, AddressRepository } from "../../domain/repositories/AddressRepository.port";
@Injectable()
export class ListMyAddressesUseCase {
    constructor(
    @Inject(ADDRESS_REPOSITORY)
    private readonly addressRepo: AddressRepository) { }
    async execute(userId: string) {
        return this.addressRepo.findByUserId(userId);
    }
}
