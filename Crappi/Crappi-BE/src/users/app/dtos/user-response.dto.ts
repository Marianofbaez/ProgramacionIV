export class UserResponseDto {
    id: string;
    name: string;
    email: string;
    role: string;
    phone?: string;
    createdAt: Date;
    constructor(id: string, name: string, email: string, role: string, createdAt: Date, phone?: string) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.role = role;
        this.phone = phone;
        this.createdAt = createdAt;
    }
}
