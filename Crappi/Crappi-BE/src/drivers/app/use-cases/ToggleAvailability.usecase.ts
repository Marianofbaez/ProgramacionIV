import { Inject, Injectable } from "@nestjs/common";
import { DRIVER_REPOSITORY, DriverRepository } from "../../domain/repositories/DriverRepository.port";
import { DriverProfile } from "../../domain/entities/DriverProfile";
import { v4 as uuidv4 } from "uuid";
@Injectable()
export class ToggleAvailabilityUseCase {
    constructor(
    @Inject(DRIVER_REPOSITORY)
    private readonly driverRepo: DriverRepository) { }
    async execute(userId: string, isAvailable: boolean) {
        let driver = await this.driverRepo.findByUserId(userId);
        if (!driver) {
            driver = new DriverProfile(uuidv4(), userId, isAvailable);
        }
        else {
            driver.setAvailable(isAvailable);
        }
        return this.driverRepo.save(driver);
    }
}
