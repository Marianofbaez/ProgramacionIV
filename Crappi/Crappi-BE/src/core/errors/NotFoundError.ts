import { DomainError } from "./DomainError";
export class NotFoundError extends DomainError {
    constructor(message = "Not found", meta?: Record<string, unknown>) {
        super(message, "NOT_FOUND", meta);
    }
}
