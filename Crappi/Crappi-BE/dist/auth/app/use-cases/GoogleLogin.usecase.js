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
const TokenService_port_1 = require("../../domain/ports/TokenService.port");
const AuthProvider_port_1 = require("../../domain/ports/AuthProvider.port");
const UserRepository_port_1 = require("../../../users/domain/repositories/UserRepository.port");
const RestaurantRepository_port_1 = require("../../../restaurants/domain/repositories/RestaurantRepository.port");
const uuid_1 = require("uuid");
const User_1 = require("../../../users/domain/entities/User");
let GoogleLoginUseCase = class GoogleLoginUseCase {
    constructor(authProvider, usersRepo, tokenService, restaurantRepo) {
        this.authProvider = authProvider;
        this.usersRepo = usersRepo;
        this.tokenService = tokenService;
        this.restaurantRepo = restaurantRepo;
    }
    async execute(code) {
        const defaultRole = this.extractRoleFromCode(code);
        const profile = await this.authProvider.getProfileFromCode(code);
        let user = await this.usersRepo.findByEmail(profile.email);
        if (!user) {
            const id = (0, uuid_1.v4)();
            const newUser = new User_1.User(id, profile.name || "Unnamed", profile.email, defaultRole, undefined, new Date());
            user = await this.usersRepo.save(newUser);
        }
        else {
        }
        if (user.role === "VENDOR") {
            const existingRestaurant = await this.restaurantRepo.findByOwnerId(user.id);
            if (!existingRestaurant) {
                const { Restaurant } = await Promise.resolve().then(() => require("../../../restaurants/domain/entities/Restaurant"));
                const restaurantId = (0, uuid_1.v4)();
                const newRestaurant = new Restaurant(restaurantId, `${user.name}'s Restaurant`, [], 0, true, user.id);
                await this.restaurantRepo.create(newRestaurant);
            }
        }
        const token = this.tokenService.sign({
            sub: user.id,
            email: user.email,
            role: user.role
        });
        return { access_token: token };
    }
    extractRoleFromCode(code) {
        const emailIndex = code.indexOf("-email-");
        let rolePart;
        if (emailIndex !== -1) {
            const beforeEmail = code.substring(0, emailIndex);
            const parts = beforeEmail.split("-");
            rolePart = parts[parts.length - 1]?.toUpperCase();
        }
        else {
            const parts = code.split("-");
            rolePart = parts[parts.length - 1]?.toUpperCase();
        }
        const validRoles = ["BUYER", "VENDOR", "DRIVER", "ADMIN"];
        if (rolePart && validRoles.includes(rolePart)) {
            return rolePart;
        }
        return "BUYER";
    }
};
exports.GoogleLoginUseCase = GoogleLoginUseCase;
exports.GoogleLoginUseCase = GoogleLoginUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(AuthProvider_port_1.AUTH_PROVIDER)),
    __param(1, (0, common_1.Inject)(UserRepository_port_1.USER_REPOSITORY)),
    __param(2, (0, common_1.Inject)(TokenService_port_1.TOKEN_SERVICE)),
    __param(3, (0, common_1.Inject)(RestaurantRepository_port_1.RESTAURANT_REPOSITORY)),
    __metadata("design:paramtypes", [Object, Object, Object, Object])
], GoogleLoginUseCase);
//# sourceMappingURL=GoogleLogin.usecase.js.map