// order.ts

export interface Order {
  orderId: number;
  userId: number;
  productId: string;
  productName: string;
  imageurl: string;
  addressId: string;
  paymentMethod: string;
  price: number;
  quantity: string;
  deliverySpan: string;
  fullName: string;
  mobileNumber: number;
  pinCode: number;
  houseNo: string;
  areaDetails: string;
  city: string;
  state: string;
  showDetails: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  products: Product[]; // Array of products in the order
  orderStatus: string;
  paymentStatus: string;
}

export interface Product {
  productId: string;
  productName: string;
  quantity: number;
  
}

export interface OrderRefund {
  orderId: number;
  refundId: number;
  status: string;
}


export interface OrderRefuntStatus{
  orderId: number;
  status: string;
}

export interface CheckoutOrder {
  orderId: number;
  cartId: string;
  userId: number;
  productId: string;
  productName: string;
  imageurl: string;
  addressId: string;
  paymentMethod: string;
  price: number;
  quantity: string;
  deliverySpan: string;
  fullName: string;
  mobileNumber: number;
  pinCode: number;
  houseNo: string;
  areaDetails: string;
  city: string;
  state: string;
  showDetails: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  products: Product[]; // Array of products in the order
  orderStatus: string;
  paymentStatus: string;
}
