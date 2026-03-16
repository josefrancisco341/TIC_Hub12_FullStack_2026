import type { Product } from "./product.model.js"

interface CartItem{
    product:Product
    quantity:number
}

export class Cart {
    constructor(public listProduct: CartItem[]=[]){}

    addItem(product:Product, quantity: number){
        
        const existItem = this.listProduct.findIndex((item=>item.product.name === product.name)) > -1
        if (existItem) {
            this.listProduct = this.listProduct.map((item)=>{
                if(item.product.name === product.name){
                    return {
                        product,
                        quantity:item.quantity + quantity
                    }
                }
                return item
            }) 
        } else {
            this.listProduct.push({product, quantity})
        }
    }

    removerItem(product: Product){
        const index = this.listProduct.findIndex((item=>item.product.id === product.id));
        if (index > -1) {
            if (this.listProduct[index]!.quantity > 1) {
                this.listProduct[index]!.quantity -= 1;
            } else {
                this.excludeItem(product);
            }
        }
    }

    excludeItem(product: Product) {
        this.listProduct = this.listProduct.filter(item => item.product.id !== product.id);
    }


    getTotalItens(): number {
        return this.listProduct.reduce((total, item) => total + item.quantity, 0)
    }

    getFinalPrice(): number {
        return this.listProduct.reduce((total, item) => total + (item.product.price * item.quantity), 0)
    }
}

