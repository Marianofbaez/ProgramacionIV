import { Inject, Injectable } from "@nestjs/common";
import { TOKEN_SERVICE, TokenService } from "../../domain/ports/TokenService.port";
import { AUTH_PROVIDER, AuthProvider } from "../../domain/ports/AuthProvider.port";
import { USER_REPOSITORY, UserRepository } from "../../../users/domain/repositories/UserRepository.port";
import { RESTAURANT_REPOSITORY, RestaurantRepository } from "../../../restaurants/domain/repositories/RestaurantRepository.port";
import { v4 as uuidv4 } from "uuid";
import { User } from "../../../users/domain/entities/User";
@Injectable()
export class GoogleLoginUseCase {
    constructor(
    @Inject(AUTH_PROVIDER)
    private authProvider: AuthProvider, 
    @Inject(USER_REPOSITORY)
    private usersRepo: UserRepository, 
    @Inject(TOKEN_SERVICE)
    private tokenService: TokenService, 
    @Inject(RESTAURANT_REPOSITORY)
    private restaurantRepo: RestaurantRepository) { }
    async execute(code: string) {
        const defaultRole = this.extractRoleFromCode(code);
        const profile = await this.authProvider.getProfileFromCode(code);
        let user = await this.usersRepo.findByEmail(profile.email);
        if (!user) {
            const id = uuidv4();
            const newUser = new User(id, profile.name || "Unnamed", profile.email, defaultRole, undefined, new Date());
            user = await this.usersRepo.save(newUser);
        }
        else {
        }
        if (user.role === "VENDOR") {
            const existingRestaurant = await this.restaurantRepo.findByOwnerId(user.id);
            if (!existingRestaurant) {
                const { Restaurant } = await import("../../../restaurants/domain/entities/Restaurant");
                const restaurantId = uuidv4();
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
    private extractRoleFromCode(code: string): "BUYER" | "VENDOR" | "DRIVER" | "ADMIN" {
        const emailIndex = code.indexOf("-email-");
        let rolePart: string;
        if (emailIndex !== -1) {
            const beforeEmail = code.substring(0, emailIndex);
            const parts = beforeEmail.split("-");
            rolePart = parts[parts.length - 1]?.toUpperCase();
        }
        else {
            const parts = code.split("-");
            rolePart = parts[parts.length - 1]?.toUpperCase();
        }
        const validRoles: ("BUYER" | "VENDOR" | "DRIVER" | "ADMIN")[] = ["BUYER", "VENDOR", "DRIVER", "ADMIN"];
        if (rolePart && validRoles.includes(rolePart as "BUYER" | "VENDOR" | "DRIVER" | "ADMIN")) {
            return rolePart as "BUYER" | "VENDOR" | "DRIVER" | "ADMIN";
        }
        return "BUYER";
    }
}
