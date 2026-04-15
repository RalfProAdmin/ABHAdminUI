export class ProductObject {
    productId: number = 0;
    productName: string = '';
    description: string = '';
    offer: string = '';
    price: number = 0;
    categoryId: number = 0;
    availability: string = '';
    deliverySpan: string = '';
    imageUrl: string = '';
    enquiry?: boolean;
    isUsed?: boolean;
    isActive: boolean = true;
    createdAt: Date = new Date();
    updatedAt: Date = new Date();
    quantity: number = 0;
    benefits:string = '';
    isInWishlist?: boolean;
  }

  export class ProductcategoryObject {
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
    benefits: string = '';
    isInWishlist?: boolean;
    level1CategoryName: string = ''; // New field added
}

  export class checkout {
    productId: number = 0;
    cartId:number =0;
    productName: string = '';
    description: string = '';
    offer: string = '';
    price: number = 0;
    category: string = '';
    availability: string = '';
    deliverySpan: string = '';
    imageUrl: string = '';
    isActive: boolean = true;
    createdAt: Date = new Date();
    updatedAt: Date = new Date();
    quantity: number = 0;
  }

  export class ProductsObject {
    productId: number = 0;
    productName: string = '';
    description: string = '';
    offer: string = '';
    price: number = 0;
    categoryId: number =0;
    availability: string = '';
    deliverySpan: string = '';
    imageUrl: string = '';
    isActive: boolean = true;
    createdAt: Date = new Date();
    updatedAt: Date = new Date();
    quantity: number = 0;
    benefits:string = '';
    isInWishlist?: boolean;
    wishId: number = 0;
  }
  