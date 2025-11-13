export const AUTH_PROVIDER = "AUTH_PROVIDER";
export interface GoogleProfile {
    sub: string;
    email: string;
    name?: string;
}
export interface AuthProvider {
    getProfileFromCode(code: string): Promise<GoogleProfile>;
}
