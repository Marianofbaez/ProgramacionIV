"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DriverProfile = void 0;
class DriverProfile {
    constructor(id, userId, isAvailable, createdAt) {
        this.id = id;
        this.userId = userId;
        this.isAvailable = isAvailable;
        this.createdAt = createdAt;
    }
    setAvailable(available) {
        this.isAvailable = available;
    }
    toggleAvailability() {
        this.isAvailable = !this.isAvailable;
    }
}
exports.DriverProfile = DriverProfile;
//# sourceMappingURL=DriverProfile.js.map