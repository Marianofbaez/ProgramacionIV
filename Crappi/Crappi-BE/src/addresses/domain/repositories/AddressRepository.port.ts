import { Address } from "../entities/Address";
export const ADDRESS_REPOSITORY = "ADDRESS_REPOSITORY";
export interface AddressRepository {
    findByUserId(userId: string): Promise<Address[]>;
    findById(id: string): Promise<Address | null>;
    save(address: Address): Promise<Address>;
    unmarkAllAsDefault(userId: string): Promise<void>;
}
