import { Injectable } from "@nestjs/common";
import { WalletDomainService } from "../../domain/services/WalletDomainService";
@Injectable()
export class GetBalanceUseCase {
    constructor(private readonly walletService: WalletDomainService) { }
    async execute(userId: string) {
        const balance = this.walletService.calculateBalance(userId);
        return { userId, balance };
    }
}
