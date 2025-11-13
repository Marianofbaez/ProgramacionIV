import { Body, Controller, Get, Post, UseGuards, Request } from "@nestjs/common";
import { ListMyAddressesUseCase } from "../../app/use-cases/ListMyAddresses.usecase";
import { AddMyAddressUseCase } from "../../app/use-cases/AddMyAddress.usecase";
import { AddAddressDto } from "../../app/dtos/add-address.dto";
import { JwtAuthGuard } from "../../../core/auth";
@Controller("me/addresses")
@UseGuards(JwtAuthGuard)
export class AddressesController {
    constructor(private readonly listAddressesUseCase: ListMyAddressesUseCase, private readonly addAddressUseCase: AddMyAddressUseCase) { }
    @Get()
    async list(
    @Request()
    req: any) {
        const userId = req.user.sub;
        return this.listAddressesUseCase.execute(userId);
    }
    @Post()
    async add(
    @Request()
    req: any, 
    @Body()
    dto: AddAddressDto) {
        const userId = req.user.sub;
        return this.addAddressUseCase.execute(userId, dto);
    }
}
