export class DomainError extends Error {
    public readonly code: string;
    public readonly meta?: Record<string, unknown>;
    constructor(message: string, code = "DOMAIN_ERROR", meta?: Record<string, unknown>) {
        super(message);
        this.code = code;
        this.meta = meta;
        Object.setPrototypeOf(this, new.target.prototype);
    }
}
