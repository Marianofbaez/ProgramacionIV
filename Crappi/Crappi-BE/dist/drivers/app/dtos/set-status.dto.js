"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SetStatusDto = exports.DriverOrderStatus = void 0;
const class_validator_1 = require("class-validator");
var DriverOrderStatus;
(function (DriverOrderStatus) {
    DriverOrderStatus["PICKED_UP"] = "PICKED_UP";
    DriverOrderStatus["ON_THE_WAY"] = "ON_THE_WAY";
    DriverOrderStatus["DELIVERED"] = "DELIVERED";
})(DriverOrderStatus || (exports.DriverOrderStatus = DriverOrderStatus = {}));
class SetStatusDto {
}
exports.SetStatusDto = SetStatusDto;
__decorate([
    (0, class_validator_1.IsEnum)(DriverOrderStatus),
    __metadata("design:type", String)
], SetStatusDto.prototype, "status", void 0);
//# sourceMappingURL=set-status.dto.js.map