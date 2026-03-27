export interface IOrder     {
  _id:string;
  user:string;
  orderItems:IOrderItem[];
  shippingAddress:IShippingAddress;
  paymentMethod:string;
  totalPrice:number;
  isPaid:boolean;
  paidAt:Date;
  status:string;
}
export interface IOrderRes {
  message:string;
  data:IOrder;
}
export interface IOrdersRes {
  message:string;
  data:IOrder[];
}

export interface IOrderItem {
  product:string;
  name:string;
  quantity:number;
  price:number;
  image:string;
}
export interface IShippingAddress {
  address:string;
  city:string;
  phone:string;
}

export interface ICreateOrder {
  orderItems:IOrderItem[];
  shippingAddress:IShippingAddress;
  paymentMethod:string;
  totalPrice:number;
}
