import { DriverProfile } from "../entities/DriverProfile";
export const DRIVER_REPOSITORY = "DRIVER_REPOSITORY";
export interface DriverRepository {
    findByUserId(userId: string): Promise<DriverProfile | null>;
    findById(id: string): Promise<DriverProfile | null>;
    save(driver: DriverProfile): Promise<DriverProfile>;
}
