"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoogleAuthAdapter = void 0;
const common_1 = require("@nestjs/common");
let GoogleAuthAdapter = class GoogleAuthAdapter {
    async getProfileFromCode(code) {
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
};
exports.GoogleAuthAdapter = GoogleAuthAdapter;
exports.GoogleAuthAdapter = GoogleAuthAdapter = __decorate([
    (0, common_1.Injectable)()
], GoogleAuthAdapter);
//# sourceMappingURL=GoogleAuth.adapter.js.map