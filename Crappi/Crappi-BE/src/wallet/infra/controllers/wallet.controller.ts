import { Body, Controller, Get, Post, UseGuards, Request } from "@nestjs/common";
import { GetBalanceUseCase } from "../../app/use-cases/GetBalance.usecase";
import { HoldFundsUseCase } from "../../app/use-cases/HoldFunds.usecase";
import { CaptureFundsUseCase } from "../../app/use-cases/CaptureFunds.usecase";
import { ReleaseFundsUseCase } from "../../app/use-cases/ReleaseFunds.usecase";
import { PaymentOperationDto } from "../../app/dtos/payment-operation.dto";
import { JwtAuthGuard } from "../../../core/auth";
@Controller("wallet")
@UseGuards(JwtAuthGuard)
export class WalletController {
    constructor(private readonly getBalanceUseCase: GetBalanceUseCase, private readonly holdFundsUseCase: HoldFundsUseCase, private readonly captureFundsUseCase: CaptureFundsUseCase, private readonly releaseFundsUseCase: ReleaseFundsUseCase) { }
    @Get("balance")
    async getBalance(
    @Request()
    req: any) {
        const userId = req.user.sub;
        return this.getBalanceUseCase.execute(userId);
    }
    @Post("hold")
    async hold(
    @Request()
    req: any, 
    @Body()
    dto: PaymentOperationDto) {
        const userId = req.user.sub;
        return this.holdFundsUseCase.execute(dto.orderId, dto.amount, userId);
    }
    @Post("capture")
    async capture(
    @Request()
    req: any, 
    @Body()
    dto: PaymentOperationDto) {
        const userId = req.user.sub;
        return this.captureFundsUseCase.execute(dto.orderId, dto.amount, userId);
    }
    @Post("release")
    async release(
    @Request()
    req: any, 
    @Body()
    dto: PaymentOperationDto) {
        const userId = req.user.sub;
        return this.releaseFundsUseCase.execute(dto.orderId, dto.amount, userId);
    }
}
