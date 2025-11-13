"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthModule = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("@nestjs/config");
const auth_controller_1 = require("./infra/controllers/auth.controller");
const users_module_1 = require("../users/users.module");
const restaurants_module_1 = require("../restaurants/restaurants.module");
const JwtToken_provider_1 = require("./infra/providers/JwtToken.provider");
const TokenService_port_1 = require("./domain/ports/TokenService.port");
const AuthProvider_port_1 = require("./domain/ports/AuthProvider.port");
const GoogleAuth_adapter_1 = require("./infra/providers/GoogleAuth.adapter");
const GoogleLogin_usecase_1 = require("./app/use-cases/GoogleLogin.usecase");
let AuthModule = class AuthModule {
};
exports.AuthModule = AuthModule;
exports.AuthModule = AuthModule = __decorate([
    (0, common_1.Module)({
        imports: [
            (0, common_1.forwardRef)(() => users_module_1.UsersModule),
            (0, common_1.forwardRef)(() => restaurants_module_1.RestaurantsModule),
            config_1.ConfigModule,
            jwt_1.JwtModule.registerAsync({
                inject: [config_1.ConfigService],
                useFactory: (cfg) => ({
                    secret: cfg.get("JWT_SECRET") || "dev-secret",
                    signOptions: { expiresIn: "7d" }
                })
            })
        ],
        controllers: [auth_controller_1.AuthController],
        providers: [
            { provide: TokenService_port_1.TOKEN_SERVICE, useClass: JwtToken_provider_1.JwtTokenProvider },
            { provide: AuthProvider_port_1.AUTH_PROVIDER, useClass: GoogleAuth_adapter_1.GoogleAuthAdapter },
            GoogleLogin_usecase_1.GoogleLoginUseCase
        ],
        exports: [TokenService_port_1.TOKEN_SERVICE]
    })
], AuthModule);
//# sourceMappingURL=auth.module.js.map