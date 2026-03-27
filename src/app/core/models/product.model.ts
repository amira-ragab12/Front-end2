export interface IProduct{
  _id:string;
  name:string;
    price:number;
    desc:string;
    stock:number;
    imgURL:string;
    slug:string;
}
export interface IProductsRes {
  message:string;
  data:IProduct[];
}
export interface IProductRes {
  message:string;
  data:IProduct;
}
