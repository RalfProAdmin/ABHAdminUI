export interface OrderModel {
  data: Orders[];
}

export interface Orders {
  order_id: number;
  order_number: number;
  consumer_id: number;
  shipping_address_id: number;
  billing_address_id: number;
  delivery_description: string;
  payment_method: string;
  payment_status: string;
  created_at: string;
  total: number;
  products: Product[];
  billing_address: Address;
  shipping_address: Address;
  sub_orders: SubOrder;
  order_status: OrderStatus;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  sale_price: number;
  discount: number;
  quantity: number;
  stock_status: string;
  unit: string;
  slug: string;
  type: string;
  weight: number;
  status: boolean;
  product_thumbnail: {
    original_url: string;
  };
}

export interface Address {
  id: number;
  user_id: number;
  title: string;
  street: string;
  state: string;
  city: string;
  pincode: number;
  phone: string;
}

export interface SubOrder {
  subordersFk: any[];
  length: number;
}

export interface OrderStatus {
  id: number;
  OrderId: number;
  name: string | null;
  slug: string | null;
  status: boolean;
}