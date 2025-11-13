import { SetMetadata } from "@nestjs/common";
import { ROLES_KEY } from "./roles.guard";
export const Roles = (...roles: ("BUYER" | "VENDOR" | "DRIVER" | "ADMIN")[]) => SetMetadata(ROLES_KEY, roles);
