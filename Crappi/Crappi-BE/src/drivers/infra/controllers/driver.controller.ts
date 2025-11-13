import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards, Request } from "@nestjs/common";
import { ToggleAvailabilityUseCase } from "../../app/use-cases/ToggleAvailability.usecase";
import { ListAvailableOrdersUseCase } from "../../app/use-cases/ListAvailableOrders.usecase";
import { ListMyAcceptedOrdersUseCase } from "../../app/use-cases/ListMyAcceptedOrders.usecase";
import { AcceptOrderUseCase } from "../../app/use-cases/AcceptOrder.usecase";
import { DriverSetStatusUseCase } from "../../app/use-cases/DriverSetStatus.usecase";
import { GetEarningsUseCase } from "../../app/use-cases/GetEarnings.usecase";
import { GetDeliveredOrdersHistoryUseCase } from "../../app/use-cases/GetDeliveredOrdersHistory.usecase";
import { ToggleAvailabilityDto } from "../../app/dtos/toggle-availability.dto";
import { SetStatusDto } from "../../app/dtos/set-status.dto";
import { JwtAuthGuard, RolesGuard, Roles } from "../../../core/auth";
@Controller("driver")
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles("DRIVER")
export class DriversController {
    constructor(private readonly toggleAvailabilityUseCase: ToggleAvailabilityUseCase, private readonly listAvailableOrdersUseCase: ListAvailableOrdersUseCase, private readonly listMyAcceptedOrdersUseCase: ListMyAcceptedOrdersUseCase, private readonly acceptOrderUseCase: AcceptOrderUseCase, private readonly driverSetStatusUseCase: DriverSetStatusUseCase, private readonly getEarningsUseCase: GetEarningsUseCase, private readonly getDeliveredOrdersHistoryUseCase: GetDeliveredOrdersHistoryUseCase) { }
    @Patch("availability")
    async toggleAvailability(
    @Request()
    req: any, 
    @Body()
    dto: ToggleAvailabilityDto) {
        const driverId = req.user.sub;
        return this.toggleAvailabilityUseCase.execute(driverId, dto.isAvailable);
    }
    @Get("orders/available")
    async listAvailable(
    @Query("status")
    status?: string) {
        return this.listAvailableOrdersUseCase.execute(status);
    }
    @Get("orders/my")
    async listMyAcceptedOrders(
    @Request()
    req: any) {
        const driverId = req.user.sub;
        return this.listMyAcceptedOrdersUseCase.execute(driverId);
    }
    @Post("orders/:id/accept")
    async acceptOrder(
    @Request()
    req: any, 
    @Param("id")
    id: string) {
        const driverId = req.user.sub;
        return this.acceptOrderUseCase.execute(id, driverId);
    }
    @Patch("orders/:id/status")
    async setStatus(
    @Param("id")
    id: string, 
    @Body()
    dto: SetStatusDto) {
        return this.driverSetStatusUseCase.execute(id, dto.status);
    }
    @Get("earnings")
    async getEarnings(
    @Request()
    req: any) {
        const driverId = req.user.sub;
        return this.getEarningsUseCase.execute(driverId);
    }
    @Get("orders/delivered")
    async getDeliveredOrdersHistory(
    @Request()
    req: any) {
        const driverId = req.user.sub;
        return this.getDeliveredOrdersHistoryUseCase.execute(driverId);
    }
}
