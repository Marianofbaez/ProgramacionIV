import { IsNotEmpty, IsNumber, IsPositive, IsString } from "class-validator";
export class PaymentOperationDto {
    @IsString()
    @IsNotEmpty()
    orderId!: string;
    @IsNumber()
    @IsPositive()
    amount!: number;
}
