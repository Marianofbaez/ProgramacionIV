import { Module, forwardRef } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UsersController } from "./infra/controllers/users.controller";
import { UserOrm } from "./infra/typeorm/User.orm-entity";
import { UserTypeOrmRepository } from "./infra/typeorm/UserTypeOrmRepository";
import { USER_REPOSITORY } from "./domain/repositories/UserRepository.port";
import { GetUserByIdUseCase } from "./app/use-cases/GetUserById.usecase";
import { UpdateMeUseCase } from "./app/use-cases/UpdateMe.usecase";
import { AuthModule } from "../auth/auth.module";
@Module({
    imports: [
        TypeOrmModule.forFeature([UserOrm]),
        forwardRef(() => AuthModule)
    ],
    controllers: [UsersController],
    providers: [
        { provide: USER_REPOSITORY, useClass: UserTypeOrmRepository },
        GetUserByIdUseCase,
        UpdateMeUseCase
    ],
    exports: [USER_REPOSITORY]
})
export class UsersModule {
}
