"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DomainError = void 0;
class DomainError extends Error {
    constructor(message, code = "DOMAIN_ERROR", meta) {
        super(message);
        this.code = code;
        this.meta = meta;
        Object.setPrototypeOf(this, new.target.prototype);
    }
}
exports.DomainError = DomainError;
//# sourceMappingURL=DomainError.js.map