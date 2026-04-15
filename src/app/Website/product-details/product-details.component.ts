import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from 'src/app/Services/products.service';
import { ProductObject } from 'src/app/Admin/product-list/product.model';
import { CartService } from 'src/app/Services/cart.service';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/Services/auth.service';
import { LoginComponent } from 'src/app/login/login.component';
import { MatDialog } from '@angular/material/dialog';
import { WishlistService } from 'src/app/Services/wishlist.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent implements OnInit {
  productId!: number;
  product!: ProductObject;
  showAbout: boolean = false;
  showBenefits: boolean = false;
  userId!: number | null;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,
    private wishlistService: WishlistService,
    private snackBar: MatSnackBar,
    private toastr: ToastrService,
    private authService: AuthService,
    public dialog: MatDialog,
    private cookieService: CookieService
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.productId = +params['productId'];
      this.loadProductDetails();
    });
    this.userId = this.authService.getUserId();
  }

  loadProductDetails() {
    this.productService.getProductById(this.productId).subscribe(
      (product: ProductObject) => {
        this.product = product;
        this.updateProductQuantity();  // Update quantity based on user state
        this.checkWishlistStatus();
      },
      (error) => {
        this.toastr.error('Failed to load product details. Please try again later.');
      }
    );
  }

  updateProductQuantity() {
    const userId = this.authService.getUserId();

    if (userId) {
      // User is logged in; fetch cart items from the database
      this.cartService.getCart(userId).subscribe(
        (cartItems: any[]) => {
          const cartItem = cartItems.find(item => item.productId === this.product.productId);
          this.product.quantity = cartItem ? cartItem.quantity : 0;
        },
        (error) => {
          console.error('Failed to fetch cart items', error);
        }
      );
    } else {
      // User is not logged in; fetch quantity from cookies
      const currentQuantity = this.cookieService.get(this.product.productId.toString()) || '0';
      this.product.quantity = parseInt(currentQuantity, 10); // Set quantity from cookies
    }
  }

  addToCart(product: ProductObject) {
    const userId = this.authService.getUserId();

    if (userId === null) {
      // User is not logged in, store in cookies
      const currentQuantity = this.cookieService.get(product.productId.toString()) || '0';
      const newQuantity = (parseInt(currentQuantity, 10) + 1).toString();
      this.cookieService.set(product.productId.toString(), newQuantity, 1); // Expires in 1 day

      // Update the product quantity immediately in the UI
      this.updateQuantityInUI(product, newQuantity);
      return;
    }

    const cartItem = {
      userId: userId,
      productId: product.productId,
      quantity: 1
    };

    this.cartService.addToCart(cartItem).subscribe(
      response => {
        product.quantity = 1; // Reset quantity after adding to cart
        window.location.reload(); // Reload to reflect changes in cart
      },
      error => {
        this.toastr.error('Failed to add product to cart. Please try again later.');
      }
    );
  }

  updateQuantityInUI(product: ProductObject, newQuantity: string) {
    product.quantity = parseInt(newQuantity, 10);
  }

  transferCookiesToCart() {
    const cookieData = this.cookieService.getAll();
    const userId = this.authService.getUserId();

    for (const [productId, quantity] of Object.entries(cookieData)) {
      const cartItem = {
        userId: userId,
        productId: parseInt(productId, 10),
        quantity: parseInt(quantity, 10)
      };

      this.cartService.addToCart(cartItem).subscribe(
        response => {
          // Optionally handle the response
        },
        error => {
          console.error('Failed to transfer cookie to cart:', error);
        }
      );

      // After adding to cart, remove the cookie
      this.cookieService.delete(productId);
    }
  }

  addToWishlist(product: ProductObject) {
    const userId = this.authService.getUserId();
    if (userId === null) {
      this.openLoginDialog();
      return;
    }
    const wishlistItem = {
      userId: userId,
      productId: product.productId
    };
    this.wishlistService.addToWishlist(wishlistItem).subscribe(
      response => {
        this.snackBar.open('Added to Your Wishlist', 'Close', { duration: 3000 });
      },
      error => {
        this.toastr.error('Failed to add product to Wishlist. Please try again later.');
      }
    );
  }

  checkWishlistStatus() {
    const userId = this.authService.getUserId();
    if (userId) {
      this.wishlistService.getWishlistStatus(userId, this.product.productId).subscribe(
        (response: any) => {
          this.product.isInWishlist = response.message === 'Exist';
        },
        (error) => {
          console.error('Failed to check wishlist status', error);
        }
      );
    }
  }

  toggleWishlist(product: ProductObject) {
    const userId = this.authService.getUserId();
    if (!userId) {
      this.openLoginDialog();
      return;
    }

    if (product.isInWishlist) {
      this.wishlistService.getWishlistId(userId, product.productId).subscribe(
        (response: any) => {
          const wishId = response.wishId;
          this.wishlistService.removeFromWishlist(wishId).subscribe(
            () => {
              product.isInWishlist = false;
              this.snackBar.open('Removed from Wishlist', 'Close', { duration: 2000 });
            },
            error => {
              this.toastr.error('Failed to remove product from Wishlist. Please try again later.');
            }
          );
        },
        error => {
          this.toastr.error('Failed to retrieve wishlist ID. Please try again later.');
        }
      );
    } else {
      this.wishlistService.addToWishlist({ userId, productId: product.productId }).subscribe(
        () => {
          product.isInWishlist = true;
          this.snackBar.open('Added to Wishlist', 'Close', { duration: 1000 });
        },
        error => {
          this.toastr.error('Failed to add product to Wishlist. Please try again later.');
        }
      );
    }
  }

  openLoginDialog() {
    const dialogRef = this.dialog.open(LoginComponent, {
      width: '50%',
      height: '70%'
    });

    dialogRef.afterClosed().subscribe(() => {
      // Call to transfer cookies to cart after successful login
      if (this.authService.getUserId() !== null) {
        this.transferCookiesToCart();
      }
    });
  }

  convertToNumber(value: string): number {
    return parseInt(value, 10);
  }

  increaseQuantity(product: ProductObject, availability: string) {
    const maxAvailability = parseInt(availability, 10);
    if (product.quantity < maxAvailability) {
      const userId = this.authService.getUserId();
      
      if (userId === null) {
        // Update quantity from cookie
        const currentQuantity = this.cookieService.get(product.productId.toString()) || '0';
        const newQuantity = (parseInt(currentQuantity, 10) + 1).toString();
        this.cookieService.set(product.productId.toString(), newQuantity, 1);
        this.updateQuantityInUI(product, newQuantity); // Update UI immediately
        
        return;
      }

      product.quantity += 1; // Update quantity for logged-in user

      const cartItem = {
        userId: userId,
        productId: product.productId,
        quantity: product.quantity
      };

      this.cartService.updateCartItem(userId, product.productId, cartItem).subscribe(
        response => {
          product.quantity = response.quantity; // Update based on response
        },
        error => {
          product.quantity -= 1; // Rollback on error
          
        }
      );
    } else {
      this.toastr.warning('Reached maximum available quantity.');
    }
  }

  decreaseQuantity(product: ProductObject) {
    const userId = this.authService.getUserId();
    
    if (userId === null) {
      // Decrease quantity in cookies
      const currentQuantity = this.cookieService.get(product.productId.toString()) || '0';
      const newQuantity = Math.max(parseInt(currentQuantity, 10) - 1, 0).toString();
      this.cookieService.set(product.productId.toString(), newQuantity, 1);
      this.updateQuantityInUI(product, newQuantity); // Update UI immediately
      return;
    }

    if (product.quantity > 0) {
      product.quantity -= 1; // Decrease quantity for logged-in user

      const cartItem = {
        userId: userId,
        productId: product.productId,
        quantity: product.quantity
      };

      this.cartService.updateCartItem(userId, product.productId, cartItem).subscribe(
        response => {
          product.quantity = response.quantity;
          window.location.reload(); // Update based on response
        },
        error => {
          product.quantity += 1; // Rollback on error
          this.toastr.error('Failed to decrease product quantity in cart. Please try again later.');
        }
      );
    }
  }

  toggleShowDetails() {
    this.showAbout = !this.showAbout;
  }

  toggleBenefits() {
    this.showBenefits = !this.showBenefits;
  }
}
