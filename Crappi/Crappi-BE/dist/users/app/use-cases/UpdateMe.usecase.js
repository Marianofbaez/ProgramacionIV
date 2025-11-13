"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateMeUseCase = void 0;
const common_1 = require("@nestjs/common");
const UserRepository_port_1 = require("../../domain/repositories/UserRepository.port");
const User_mapper_1 = require("../../infra/mappers/User.mapper");
let UpdateMeUseCase = class UpdateMeUseCase {
    constructor(userRepo) {
        this.userRepo = userRepo;
    }
    async execute(userId, dto) {
        const user = await this.userRepo.findById(userId);
        if (!user) {
            throw new common_1.NotFoundException("User not found");
        }
        if (dto.name !== undefined)
            user.name = dto.name;
        if (dto.phone !== undefined)
            user.phone = dto.phone;
        const updatedUser = await this.userRepo.save(user);
        return User_mapper_1.UserMapper.toDto(updatedUser);
    }
};
exports.UpdateMeUseCase = UpdateMeUseCase;
exports.UpdateMeUseCase = UpdateMeUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(UserRepository_port_1.USER_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], UpdateMeUseCase);
//# sourceMappingURL=UpdateMe.usecase.js.map