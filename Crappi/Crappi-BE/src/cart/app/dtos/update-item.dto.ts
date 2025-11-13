import { IsNumber, IsPositive } from "class-validator";
export class UpdateItemDto {
    @IsNumber()
    @IsPositive()
    quantity!: number;
}
