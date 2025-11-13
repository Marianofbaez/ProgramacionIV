import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";
export class AddAddressDto {
    @IsString()
    @IsNotEmpty()
    label!: string;
    @IsString()
    @IsNotEmpty()
    street!: string;
    @IsString()
    @IsNotEmpty()
    city!: string;
    @IsOptional()
    @IsNumber()
    lat?: number;
    @IsOptional()
    @IsNumber()
    lng?: number;
    @IsOptional()
    @IsBoolean()
    isDefault?: boolean;
}
