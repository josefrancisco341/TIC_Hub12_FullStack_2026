import type { Category } from "../model/category.model";

export class Product {
    
    constructor(public id: number, public name: string, public price: number, public img: string, public category:Category, public discount: number) {}
    
    priceWithDiscountAppplied():number{
        return this.price*(1 - this.discount)
    }
}