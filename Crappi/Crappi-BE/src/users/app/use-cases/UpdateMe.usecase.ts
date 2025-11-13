import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { USER_REPOSITORY, UserRepository } from "../../domain/repositories/UserRepository.port";
import { UpdateUserDto } from "../dtos/update-user.dto";
import { UserResponseDto } from "../dtos/user-response.dto";
import { UserMapper } from "../../infra/mappers/User.mapper";
@Injectable()
export class UpdateMeUseCase {
    constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepo: UserRepository) { }
    async execute(userId: string, dto: UpdateUserDto): Promise<UserResponseDto> {
        const user = await this.userRepo.findById(userId);
        if (!user) {
            throw new NotFoundException("User not found");
        }
        if (dto.name !== undefined)
            user.name = dto.name;
        if (dto.phone !== undefined)
            user.phone = dto.phone;
        const updatedUser = await this.userRepo.save(user);
        return UserMapper.toDto(updatedUser);
    }
}
