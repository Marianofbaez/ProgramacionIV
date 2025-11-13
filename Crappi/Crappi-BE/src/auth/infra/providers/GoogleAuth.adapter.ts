import { Injectable } from "@nestjs/common";
import { AuthProvider, GoogleProfile } from "../../domain/ports/AuthProvider.port";
@Injectable()
export class GoogleAuthAdapter implements AuthProvider {
    async getProfileFromCode(code: string): Promise<GoogleProfile> {
        const emailMatch = code.match(/-email-(.+)$/);
        const email = emailMatch
            ? decodeURIComponent(emailMatch[1])
            : `${code}@example.com`;
        const name = email.includes("@example.com") && email !== `${code}@example.com`
            ? email.split("@")[0].charAt(0).toUpperCase() + email.split("@")[0].slice(1) + " User"
            : "Google User";
        return {
            sub: `google-${code}`,
            email: email,
            name: name
        };
    }
}
