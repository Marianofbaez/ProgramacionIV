import { Body, Controller, Post } from "@nestjs/common";
import { GoogleLoginUseCase } from "../../app/use-cases/GoogleLogin.usecase";
import { GoogleLoginDto } from "../../app/dtos/google-login.dto";
@Controller("auth")
export class AuthController {
    constructor(private readonly googleLoginUseCase: GoogleLoginUseCase) { }
    @Post("google")
    async googleLogin(
    @Body()
    dto: GoogleLoginDto) {
        return this.googleLoginUseCase.execute(dto.code);
    }
}
