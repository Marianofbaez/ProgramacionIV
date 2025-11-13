"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Address = void 0;
class Address {
    constructor(id, userId, label, street, city, isDefault, lat, lng) {
        this.id = id;
        this.userId = userId;
        this.label = label;
        this.street = street;
        this.city = city;
        this.isDefault = isDefault;
        this.lat = lat;
        this.lng = lng;
    }
    markAsDefault() {
        this.isDefault = true;
    }
    unmarkAsDefault() {
        this.isDefault = false;
    }
}
exports.Address = Address;
//# sourceMappingURL=Address.js.map