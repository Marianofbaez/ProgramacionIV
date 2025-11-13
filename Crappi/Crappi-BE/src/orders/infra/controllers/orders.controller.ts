import { Body, Controller, Get, Param, Patch, Post, UseGuards, Request } from "@nestjs/common";
import { CheckoutOrderUseCase } from "../../app/use-cases/CheckoutOrder.usecase";
import { GetMyOrdersUseCase } from "../../app/use-cases/GetMyOrders.usecase";
import { GetOrderByIdUseCase } from "../../app/use-cases/GetOrderById.usecase";
import { AdvanceOrderStatusUseCase } from "../../app/use-cases/AdvanceOrderStatus.usecase";
import { CheckoutDto } from "../../app/dtos/checkout.dto";
import { JwtAuthGuard, RolesGuard, Roles } from "../../../core/auth";
@Controller("orders")
@UseGuards(JwtAuthGuard)
export class OrdersController {
    constructor(private readonly checkoutOrderUseCase: CheckoutOrderUseCase, private readonly getMyOrdersUseCase: GetMyOrdersUseCase, private readonly getOrderByIdUseCase: GetOrderByIdUseCase, private readonly advanceOrderStatusUseCase: AdvanceOrderStatusUseCase) { }
    @Post("checkout")
    @UseGuards(RolesGuard)
    @Roles("BUYER")
    async checkout(
    @Request()
    req: any, 
    @Body()
    dto: CheckoutDto) {
        const userId = req.user.sub;
        return this.checkoutOrderUseCase.execute(userId, dto);
    }
    @Get("my")
    @UseGuards(RolesGuard)
    @Roles("BUYER")
    async getMyOrders(
    @Request()
    req: any) {
        const userId = req.user.sub;
        return this.getMyOrdersUseCase.execute(userId);
    }
    
    @Get(":id")
    async getOrderById(
    @Request()
    req: any, 
    @Param("id")
    id: string) {
        const userId = req.user.sub;
        return this.getOrderByIdUseCase.execute(id, userId);
    }

    @Patch(":id/status")
    @UseGuards(RolesGuard)
    @Roles("VENDOR")
    async advanceStatus(
    @Param("id")
    id: string, 
    @Body()
    body: {
        action: "accept" | "prepare" | "ready";
    }) {
        return this.advanceOrderStatusUseCase.execute(id, body.action);
    }
}
