import { IsOptional, IsNumber, Min, IsBoolean } from "class-validator";
export class PatchMenuItemDto {
    @IsOptional()
    @IsNumber()
    @Min(0)
    price?: number;
    @IsOptional()
    @IsBoolean()
    isAvailable?: boolean;
}
