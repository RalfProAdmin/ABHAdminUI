export interface OrderedProduct {
    orderedProductId: number;
    orderId: number;
    productId: number;
    productName: string;
    description: string;
    quantity: number;
    price: number;
    imageUrl: string;
  }
  
  export interface ShippingAddress {
    shippingAddressId: number;
    orderId: number;
    fullName: string;
    mobileNumber: string;
    alternateMobileNumber: string;
    pinCode: string;
    houseNo: string;
    areaDetails: string;
    landmark: string;
    city: string;
    state: string;
    typeOfAddress: string;
    isActive: boolean;
  }
  
  export interface OrderDeliveryDetails {
    id: number;
    orderId: number;
    fullName: string;
    dispatchDate: string; // or Date if parsed
    postOfficeBranch: string;
    trackingNumber: string;
    expectedDeliveryDate: string; // or Date if parsed
    senderContact: string;
    createdAt: string;
    updatedAt: string;
  }
  
  export interface OrderFKResponseModel {
    orderedProducts: OrderedProduct[];
    shippingAddress: ShippingAddress;
    deliveryDetails: OrderDeliveryDetails;
  }
 export interface CancelOrderRequest {
  orderId: number;
  refundPaymentType: 'bank' | 'upi';
  refundAmount: number;

  refundUpiId?: string | null;

  refundBankDetails?: {
    accountName: string;
    accountNumber: string;
    ifscCode: string;
  } | null;
}

  export interface OrderrefundFKResponseModel {
    orderedProducts: OrderedProduct[];
    shippingAddress: ShippingAddress;
    deliveryDetails: CancelOrderRequest;
  }