import { User } from "../../domain/entities/User";
import { UserResponseDto } from "../../app/dtos/user-response.dto";
export class UserMapper {
    static toDto(user: User): UserResponseDto {
        return new UserResponseDto(user.id, user.name, user.email, user.role, user.createdAt || new Date(), user.phone);
    }
}
