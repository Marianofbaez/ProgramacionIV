import { Module, Global } from "@nestjs/common";
import { JwtAuthGuard } from "./jwt-auth.guard";
import { RolesGuard } from "./roles.guard";
import { AuthModule } from "../../auth/auth.module";
@Global()
@Module({
    imports: [AuthModule],
    providers: [JwtAuthGuard, RolesGuard],
    exports: [JwtAuthGuard, RolesGuard, AuthModule]
})
export class AuthGuardsModule {
}
