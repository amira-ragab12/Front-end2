export interface ICart {
    items:ICartItem[];
    totalPrice:number;
    totalQuantity:number;
}
export interface ICartItem {
    product:string;
    name:string;
    quantity:number;
    price:number;
    image:string;
} 

export interface ICartRes {
    message:string;
    data:ICart;
}
