export class User {
    constructor(public readonly id: string, public name: string, public email: string, public role: "BUYER" | "VENDOR" | "DRIVER" | "ADMIN", public phone?: string, public readonly createdAt?: Date) { }
    updateProfile(data: {
        name?: string;
        phone?: string;
    }) {
        if (data.name)
            this.name = data.name;
        if (data.phone)
            this.phone = data.phone;
    }
}
