export type Category = string;
export class Restaurant {
    constructor(public readonly id: string, public name: string, public categories: Category[], public ratingAvg: number, public isOpen: boolean, public ownerId?: string) { }
}
