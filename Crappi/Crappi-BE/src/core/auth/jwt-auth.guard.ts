import { Injectable, CanActivate, ExecutionContext, UnauthorizedException, Inject } from "@nestjs/common";
import { TOKEN_SERVICE, TokenService } from "../../auth/domain/ports/TokenService.port";
export interface JwtPayload {
    sub: string;
    email: string;
    role: "BUYER" | "VENDOR" | "DRIVER" | "ADMIN";
    iat?: number;
    exp?: number;
}
@Injectable()
export class JwtAuthGuard implements CanActivate {
    constructor(
    @Inject(TOKEN_SERVICE)
    private tokenService: TokenService) { }
    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest();
        const authHeader = request.headers.authorization;
        if (!authHeader) {
            throw new UnauthorizedException("Token no proporcionado");
        }
        const token = authHeader.replace("Bearer ", "");
        const payload = this.tokenService.verify<JwtPayload>(token);
        if (!payload) {
            throw new UnauthorizedException("Token inv\u00E1lido");
        }
        request.user = payload;
        return true;
    }
}
