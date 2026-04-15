export interface wishlistItem {
    userId: number;
    productId: number;
    quantity: number;
  }


  export class WishlistObject {
    productId: number = 0;
    productName: string = '';
    description: string = '';
    offer: string = '';
    price: number = 0;
    categoryId: number = 0;
    availability: string = '';
    deliverySpan: string = '';
    imageUrl: string = '';
    isActive: boolean = true;
    createdAt: Date = new Date();
    updatedAt: Date = new Date();
    quantity: number = 0;
    benefits:string = '';
    wishId:number = 0;
  }
  