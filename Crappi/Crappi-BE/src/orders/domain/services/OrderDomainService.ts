import { Injectable } from "@nestjs/common";
@Injectable()
export class OrderDomainService {
    calculateDeliveryFee(subtotal: number): number {
        return 1.99;
    }
    calculateTaxes(subtotal: number): number {
        return 0;
    }
    calculateTotal(subtotal: number, deliveryFee: number, taxes: number): number {
        return +(subtotal + deliveryFee).toFixed(2);
    }
}
