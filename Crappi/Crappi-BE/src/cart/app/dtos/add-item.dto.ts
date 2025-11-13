import { IsNotEmpty, IsNumber, IsString, IsPositive } from "class-validator";
export class AddItemDto {
    @IsString()
    @IsNotEmpty()
    menuItemId!: string;
    @IsNumber()
    @IsPositive()
    quantity!: number;
}
