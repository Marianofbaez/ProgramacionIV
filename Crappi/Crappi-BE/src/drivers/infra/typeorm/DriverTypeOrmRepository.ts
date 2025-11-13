import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { DriverProfileOrm } from "./DriverProfile.orm-entity";
import { DriverProfile } from "../../domain/entities/DriverProfile";
import { DriverRepository } from "../../domain/repositories/DriverRepository.port";
@Injectable()
export class DriverTypeOrmRepository implements DriverRepository {
    constructor(
    @InjectRepository(DriverProfileOrm)
    private readonly repo: Repository<DriverProfileOrm>) { }
    async findByUserId(userId: string): Promise<DriverProfile | null> {
        const driverOrm = await this.repo.findOne({ where: { userId } });
        return driverOrm ? this.toDomain(driverOrm) : null;
    }
    async findById(id: string): Promise<DriverProfile | null> {
        const driverOrm = await this.repo.findOne({ where: { id } });
        return driverOrm ? this.toDomain(driverOrm) : null;
    }
    async save(driver: DriverProfile): Promise<DriverProfile> {
        const existing = await this.repo.findOne({ where: { id: driver.id } });
        if (existing) {
            await this.repo.update(driver.id, {
                isAvailable: driver.isAvailable
            });
            const updated = await this.repo.findOne({ where: { id: driver.id } });
            return this.toDomain(updated!);
        }
        else {
            const created = this.repo.create({
                id: driver.id,
                userId: driver.userId,
                isAvailable: driver.isAvailable
            });
            const saved = await this.repo.save(created);
            return this.toDomain(saved);
        }
    }
    private toDomain(orm: DriverProfileOrm): DriverProfile {
        return new DriverProfile(orm.id, orm.userId, orm.isAvailable, orm.createdAt);
    }
}
