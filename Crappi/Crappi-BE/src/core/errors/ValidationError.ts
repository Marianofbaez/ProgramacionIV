import { DomainError } from "./DomainError";
export class ValidationError extends DomainError {
    constructor(message = "Validation failed", meta?: Record<string, unknown>) {
        super(message, "VALIDATION_ERROR", meta);
    }
}
