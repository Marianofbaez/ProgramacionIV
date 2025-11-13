import { Module, forwardRef } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { AuthController } from "./infra/controllers/auth.controller";
import { UsersModule } from "../users/users.module";
import { RestaurantsModule } from "../restaurants/restaurants.module";
import { JwtTokenProvider } from "./infra/providers/JwtToken.provider";
import { TOKEN_SERVICE } from "./domain/ports/TokenService.port";
import { AUTH_PROVIDER } from "./domain/ports/AuthProvider.port";
import { GoogleAuthAdapter } from "./infra/providers/GoogleAuth.adapter";
import { GoogleLoginUseCase } from "./app/use-cases/GoogleLogin.usecase";
@Module({
    imports: [
        forwardRef(() => UsersModule),
        forwardRef(() => RestaurantsModule),
        ConfigModule,
        JwtModule.registerAsync({
            inject: [ConfigService],
            useFactory: (cfg: ConfigService) => ({
                secret: cfg.get<string>("JWT_SECRET") || "dev-secret",
                signOptions: { expiresIn: "7d" }
            })
        })
    ],
    controllers: [AuthController],
    providers: [
        { provide: TOKEN_SERVICE, useClass: JwtTokenProvider },
        { provide: AUTH_PROVIDER, useClass: GoogleAuthAdapter },
        GoogleLoginUseCase
    ],
    exports: [TOKEN_SERVICE]
})
export class AuthModule {
}
