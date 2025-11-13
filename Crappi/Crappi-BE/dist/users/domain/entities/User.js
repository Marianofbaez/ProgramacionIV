"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
class User {
    constructor(id, name, email, role, phone, createdAt) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.role = role;
        this.phone = phone;
        this.createdAt = createdAt;
    }
    updateProfile(data) {
        if (data.name)
            this.name = data.name;
        if (data.phone)
            this.phone = data.phone;
    }
}
exports.User = User;
//# sourceMappingURL=User.js.map