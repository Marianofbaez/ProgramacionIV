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
exports.GoogleLoginUseCase = void 0;
const common_1 = require("@nestjs/common");
const GoogleAuth_adapter_1 = require("../../infra/providers/GoogleAuth.adapter");
const TokenService_port_1 = require("../../domain/ports/TokenService.port");
const UserRepository_port_1 = require("../../../users/domain/repositories/UserRepository.port");
const uuid_1 = require("uuid");
const User_1 = require("../../../users/domain/entities/User");
let GoogleLoginUseCase = class GoogleLoginUseCase {
    constructor(google, usersRepo, tokenService) {
        this.google = google;
        this.usersRepo = usersRepo;
        this.tokenService = tokenService;
    }
    async execute(code) {
        const profile = await this.google.getProfileFromCode(code);
        let user = await this.usersRepo.findByEmail(profile.email);
        if (!user) {
            const id = (0, uuid_1.v4)();
            const newUser = new User_1.User(id, profile.name || 'Unnamed', profile.email, 'BUYER', undefined, new Date());
            user = await this.usersRepo.save(newUser);
        }
        const token = this.tokenService.sign({ sub: user.id, email: user.email, role: user.role });
        return { access_token: token };
    }
};
exports.GoogleLoginUseCase = GoogleLoginUseCase;
exports.GoogleLoginUseCase = GoogleLoginUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(UserRepository_port_1.USER_REPOSITORY)),
    __param(2, (0, common_1.Inject)(TokenService_port_1.TOKEN_SERVICE)),
    __metadata("design:paramtypes", [GoogleAuth_adapter_1.GoogleAuthAdapter, Object, Object])
], GoogleLoginUseCase);
//# sourceMappingURL=google-login.use-case.js.map