import { Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { TokenService } from "../../domain/ports/TokenService.port";
@Injectable()
export class JwtTokenProvider implements TokenService {
    constructor(private jwt: JwtService) { }
    sign(payload: Record<string, unknown>): string {
        return this.jwt.sign(payload as unknown as object);
    }
    verify<T extends object = object>(token: string): T | null {
        try {
            return this.jwt.verify<T>(token) as T;
        }
        catch (e) {
            return null;
        }
    }
}
