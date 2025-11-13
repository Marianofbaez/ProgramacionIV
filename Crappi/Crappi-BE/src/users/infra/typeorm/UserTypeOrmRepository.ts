import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { UserOrm } from "./User.orm-entity";
import { User } from "../../domain/entities/User";
import { UserRepository } from "../../domain/repositories/UserRepository.port";
@Injectable()
export class UserTypeOrmRepository implements UserRepository {
    constructor(
    @InjectRepository(UserOrm)
    private readonly repo: Repository<UserOrm>) { }
    async findById(id: string): Promise<User | null> {
        const orm = await this.repo.findOne({ where: { id } });
        return orm ? this.toDomain(orm) : null;
    }
    async findByEmail(email: string): Promise<User | null> {
        const orm = await this.repo.findOne({ where: { email } });
        return orm ? this.toDomain(orm) : null;
    }
    async save(user: User): Promise<User> {
        const existing = await this.repo.findOne({ where: { id: user.id } });
        if (existing) {
            await this.repo.update(user.id, {
                name: user.name,
                role: user.role,
                phone: user.phone
            });
            const updated = await this.repo.findOne({ where: { id: user.id } });
            return this.toDomain(updated!);
        }
        else {
            const orm = this.repo.create({
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                phone: user.phone
            });
            const saved = await this.repo.save(orm);
            return this.toDomain(saved);
        }
    }
    private toDomain(orm: UserOrm): User {
        return new User(orm.id, orm.name, orm.email, orm.role, orm.phone, orm.createdAt);
    }
}
