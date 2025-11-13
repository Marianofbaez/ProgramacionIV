"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Payment = void 0;
class Payment {
    constructor(id, orderId, amount, status, provider, trace, createdAt) {
        this.id = id;
        this.orderId = orderId;
        this.amount = amount;
        this.status = status;
        this.provider = provider;
        this.trace = trace;
        this.createdAt = createdAt;
    }
    authorize() {
        this.status = "AUTHORIZED";
    }
    capture() {
        if (this.status !== "AUTHORIZED") {
            throw new Error("Can only capture authorized payments");
        }
        this.status = "CAPTURED";
    }
    release() {
        if (this.status !== "AUTHORIZED") {
            throw new Error("Can only release authorized payments");
        }
        this.status = "RELEASED";
    }
    fail() {
        this.status = "FAILED";
    }
}
exports.Payment = Payment;
//# sourceMappingURL=Payment.js.map