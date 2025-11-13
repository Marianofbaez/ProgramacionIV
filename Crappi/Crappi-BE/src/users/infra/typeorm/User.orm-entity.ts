import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";
@Entity("users")
export class UserOrm {
    @PrimaryGeneratedColumn("uuid")
    id!: string;
    @Column()
    name!: string;
    @Column({ unique: true })
    email!: string;
    @Column({ type: "varchar", default: "BUYER" })
    role!: "BUYER" | "VENDOR" | "DRIVER" | "ADMIN";
    @Column({ nullable: true })
    phone?: string;
    @CreateDateColumn()
    createdAt!: Date;
}
