export class Address {
    constructor(public readonly id: string, public userId: string, public label: string, public street: string, public city: string, public isDefault: boolean, public lat?: number, public lng?: number) { }
    markAsDefault() {
        this.isDefault = true;
    }
    unmarkAsDefault() {
        this.isDefault = false;
    }
}
