export const TOKEN_SERVICE = "TOKEN_SERVICE";
export interface TokenService {
    sign(payload: Record<string, unknown>): string;
    verify<T extends object = object>(token: string): T | null;
}
