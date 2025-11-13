export class DriverProfile {
    constructor(public readonly id: string, public userId: string, public isAvailable: boolean, public readonly createdAt?: Date) { }
    setAvailable(available: boolean) {
        this.isAvailable = available;
    }
    toggleAvailability() {
        this.isAvailable = !this.isAvailable;
    }
}
