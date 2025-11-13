export type PaymentStatus = "PENDING" | "AUTHORIZED" | "CAPTURED" | "RELEASED" | "FAILED";
export class Payment {
    constructor(public readonly id: string, public orderId: string, public amount: number, public status: PaymentStatus, public provider: string, public trace: string, public readonly createdAt?: Date) { }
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
