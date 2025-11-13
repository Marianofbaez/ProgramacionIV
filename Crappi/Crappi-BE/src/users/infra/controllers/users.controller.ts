import { Body, Controller, Get, Param, Patch, UseGuards, Request } from "@nestjs/common";
import { GetUserByIdUseCase } from "../../app/use-cases/GetUserById.usecase";
import { UpdateMeUseCase } from "../../app/use-cases/UpdateMe.usecase";
import { UpdateUserDto } from "../../app/dtos/update-user.dto";
import { JwtAuthGuard } from "../../../core/auth";
@Controller("users")
export class UsersController {
    constructor(private readonly getUserByIdUseCase: GetUserByIdUseCase, private readonly updateMeUseCase: UpdateMeUseCase) { }
    @Get(":id")
    async getById(
    @Param("id")
    id: string) {
        return this.getUserByIdUseCase.execute(id);
    }
    @Patch("me")
    @UseGuards(JwtAuthGuard)
    async updateMe(
    @Request()
    req: any, 
    @Body()
    dto: UpdateUserDto) {
        const userId = req.user.sub;
        return this.updateMeUseCase.execute(userId, dto);
    }
}
