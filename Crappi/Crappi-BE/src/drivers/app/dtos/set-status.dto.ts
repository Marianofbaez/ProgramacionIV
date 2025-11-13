import { IsEnum } from "class-validator";
export enum DriverOrderStatus {
    PICKED_UP = "PICKED_UP",
    ON_THE_WAY = "ON_THE_WAY",
    DELIVERED = "DELIVERED"
}
export class SetStatusDto {
    @IsEnum(DriverOrderStatus)
    status!: DriverOrderStatus;
}
