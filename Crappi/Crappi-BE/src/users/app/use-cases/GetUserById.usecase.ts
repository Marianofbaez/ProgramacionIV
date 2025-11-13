import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { USER_REPOSITORY, UserRepository } from "../../domain/repositories/UserRepository.port";
import { UserResponseDto } from "../dtos/user-response.dto";
import { UserMapper } from "../../infra/mappers/User.mapper";
@Injectable()
export class GetUserByIdUseCase {
    constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepo: UserRepository) { }
    async execute(id: string): Promise<UserResponseDto> {
        const user = await this.userRepo.findById(id);
        if (!user) {
            throw new NotFoundException("User not found");
        }
        const dto = UserMapper.toDto(user);
        return {
            id: dto.id,
            name: dto.name,
            email: dto.email,
            role: dto.role,
            phone: dto.phone,
            createdAt: dto.createdAt
        };
    }
}
