"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserMapper = void 0;
const user_response_dto_1 = require("../../app/dtos/user-response.dto");
class UserMapper {
    static toDto(user) {
        return new user_response_dto_1.UserResponseDto(user.id, user.name, user.email, user.role, user.createdAt || new Date(), user.phone);
    }
}
exports.UserMapper = UserMapper;
//# sourceMappingURL=User.mapper.js.map