import { Injectable } from "@nestjs/common";
@Injectable()
export class WalletDomainService {
    calculateBalance(userId: string): number {
        return 100;
    }
    validateSufficientFunds(balance: number, amount: number): boolean {
        return balance >= amount;
    }
}
