import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { AddressOrm } from "./Address.orm-entity";
import { Address } from "../../domain/entities/Address";
import { AddressRepository } from "../../domain/repositories/AddressRepository.port";
@Injectable()
export class AddressTypeOrmRepository implements AddressRepository {
    constructor(
    @InjectRepository(AddressOrm)
    private readonly repo: Repository<AddressOrm>) { }
    async findByUserId(userId: string): Promise<Address[]> {
        const addressesOrm = await this.repo.find({ where: { userId } });
        return addressesOrm.map(this.toDomain);
    }
    async findById(id: string): Promise<Address | null> {
        const addressOrm = await this.repo.findOne({ where: { id } });
        return addressOrm ? this.toDomain(addressOrm) : null;
    }
    async save(address: Address): Promise<Address> {
        const existing = await this.repo.findOne({ where: { id: address.id } });
        if (existing) {
            await this.repo.update(address.id, {
                label: address.label,
                street: address.street,
                city: address.city,
                lat: address.lat,
                lng: address.lng,
                isDefault: address.isDefault
            });
            const updated = await this.repo.findOne({ where: { id: address.id } });
            return this.toDomain(updated!);
        }
        else {
            const created = this.repo.create({
                id: address.id,
                userId: address.userId,
                label: address.label,
                street: address.street,
                city: address.city,
                lat: address.lat,
                lng: address.lng,
                isDefault: address.isDefault
            });
            const saved = await this.repo.save(created);
            return this.toDomain(saved);
        }
    }
    async unmarkAllAsDefault(userId: string): Promise<void> {
        await this.repo.update({ userId, isDefault: true }, { isDefault: false });
    }
    private toDomain(orm: AddressOrm): Address {
        return new Address(orm.id, orm.userId, orm.label, orm.street, orm.city, orm.isDefault, orm.lat, orm.lng);
    }
}
