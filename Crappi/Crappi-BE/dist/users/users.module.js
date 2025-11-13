"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const users_controller_1 = require("./infra/controllers/users.controller");
const User_orm_entity_1 = require("./infra/typeorm/User.orm-entity");
const UserTypeOrmRepository_1 = require("./infra/typeorm/UserTypeOrmRepository");
const UserRepository_port_1 = require("./domain/repositories/UserRepository.port");
const GetUserById_usecase_1 = require("./app/use-cases/GetUserById.usecase");
const UpdateMe_usecase_1 = require("./app/use-cases/UpdateMe.usecase");
const auth_module_1 = require("../auth/auth.module");
let UsersModule = class UsersModule {
};
exports.UsersModule = UsersModule;
exports.UsersModule = UsersModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([User_orm_entity_1.UserOrm]),
            (0, common_1.forwardRef)(() => auth_module_1.AuthModule)
        ],
        controllers: [users_controller_1.UsersController],
        providers: [
            { provide: UserRepository_port_1.USER_REPOSITORY, useClass: UserTypeOrmRepository_1.UserTypeOrmRepository },
            GetUserById_usecase_1.GetUserByIdUseCase,
            UpdateMe_usecase_1.UpdateMeUseCase
        ],
        exports: [UserRepository_port_1.USER_REPOSITORY]
    })
], UsersModule);
//# sourceMappingURL=users.module.js.map