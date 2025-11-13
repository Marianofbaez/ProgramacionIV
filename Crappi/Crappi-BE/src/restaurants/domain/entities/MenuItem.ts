export class MenuItem {
    constructor(public readonly id: string, public name: string, public description: string | undefined, public price: number, public isAvailable: boolean, public restaurantId: string) { }
}
