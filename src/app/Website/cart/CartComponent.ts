import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { forkJoin, Observable } from 'rxjs';

import { CartService } from 'src/app/Services/cart.service';
import { AuthService } from 'src/app/Services/auth.service';
import { ToastrService } from 'ngx-toastr';
import { ProductObject } from 'src/app/Admin/product-list/product.model';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { ProductService } from 'src/app/Services/products.service';
import { LoginComponent } from 'src/app/login/login.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cartItems: ProductObject[] = [];
  totalItems: number = 0;
  
  navbarColor: string = '';

  constructor(
    private cartService: CartService,
    private authService: AuthService,
    private toastr: ToastrService,
    private cdr: ChangeDetectorRef,
    private router: Router,
    private cookieService: CookieService,
    private productService: ProductService,
    private dialog: MatDialog,
  ) {}

  ngOnInit(): void {
    this.loadCart();
    this.navbarColor = localStorage.getItem('navbarColor') || this.navbarColor; // Load navbar color from local storage
    console.log("Navbar color on init: ", this.navbarColor);
  }
  updateNavbarColor(newColor: string) {
    this.navbarColor = newColor; // Update the navbar color
    console.log("Navbar color updated to: ", this.navbarColor); // Debugging output
  }

  // Load Cart Items from the API or Cookies
  loadCart() {
    const userId = this.authService.getUserId();

    if (userId) {
      this.cartService.getCart(userId).subscribe(
        (items: ProductObject[]) => {
          this.cartItems = this.filterAndMapCartItems(items);
          this.updateTotalItems(); // Update total items in the cart
        },
        error => {
          console.error('Failed to load cart items', error);
          this.toastr.error('Failed to load cart items. Please try again later.');
        }
      );
    } else {
      this.loadCartFromCookies(); // Load from cookies if not authenticated
    }
  }

  // Load Cart from Cookies
  loadCartFromCookies() {
    const allCookies = this.cookieService.getAll();
    const productIds = Object.keys(allCookies);

    if (productIds.length === 0) {
      this.cartItems = []; // No items in the cart
      return;
    }

    // Fetch product details for all items in cookies
    const productObservables: Observable<ProductObject>[] = productIds.map(productId =>
      this.productService.getProductById(parseInt(productId, 10))
    );

    forkJoin(productObservables).subscribe((products: ProductObject[]) => {
      this.cartItems = products.map(product => {
        const quantity = parseInt(allCookies[product.productId.toString()], 10);
        return {
          ...product,
          quantity // Set the quantity from cookies
        } as ProductObject;
      }).filter(item => item.quantity > 0); // Filter out items with zero quantity
    }, error => {
      console.error('Failed to load product details from cookies', error);
    });
  }

  // Filter and Map Cart Items
  filterAndMapCartItems(items: ProductObject[]): ProductObject[] {
    return items.filter(item => item.quantity > 0).map(item => ({
      ...item,
      quantity: item.quantity // Ensure quantity is preserved
    }));
  }

  // Calculate Total Price of Cart Items
  getTotalPrice(): number {
    return this.cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  }

  // Update the Total Quantity of Items in Cart
  updateTotalItems() {
    this.totalItems = this.cartItems.reduce((total, item) => total + item.quantity, 0);
    this.cdr.detectChanges(); // Manually trigger change detection
  }

  increaseQuantity(item: ProductObject) {
    const userId = this.authService.getUserId();
    
    if (userId) {
      // API call to add to cart for logged-in users
      this.cartService.addToCart({ userId, productId: item.productId, quantity: 1 }).subscribe(
        (response) => {
          if (response && response.quantity !== undefined) {
            item.quantity = response.quantity; // Update local item quantity
            this.updateTotalItems(); // Update total items
            
          } else {
            console.error('Unexpected response structure:', response);
            
          }
        },
        (error) => {
          console.error('Error adding item to cart:', error);
          this.toastr.error('Failed to add item to cart. Please try again later.');
        }
      );
    } else {
      // For guest users, update quantity in cookies
      this.storeItemInCookies(item.productId);
      item.quantity += 1; // Update local item quantity
      this.updateTotalItems(); // Update total items for guest users
      this.cdr.detectChanges(); // Manually trigger change detection
      
    }
  }
  
  

  // Store item in cookies
  storeItemInCookies(productId: number) {
    const currentQuantity = this.cookieService.get(productId.toString()) || '0';
    const newQuantity = parseInt(currentQuantity, 10) + 1;
    this.cookieService.set(productId.toString(), newQuantity.toString(), { expires: 7 }); // Expires in 7 days
  }

  // Decrease quantity of a product in the cart
  decreaseQuantity(product: ProductObject) {
    const userId = this.authService.getUserId();
    
    if (!userId) {
      const cookieQuantity = this.cookieService.get(product.productId.toString());
  
      if (cookieQuantity) {
        let quantity = Math.max(0, parseInt(cookieQuantity, 10) - 1); // Decrease quantity but prevent negative
  
        if (quantity === 0) {
          // If quantity is 0, remove the item from cookies
          this.cookieService.delete(product.productId.toString());
          this.cartItems = this.cartItems.filter(item => item.productId !== product.productId); // Remove from cart items array
          
        } else {
          // Otherwise, update the cookie with the new quantity
          this.cookieService.set(product.productId.toString(), quantity.toString(), { expires: 7 });
          product.quantity = quantity; // Update local quantity for UI
          
        }
        
        this.updateTotalItems(); // Update total items for guest users
        this.cdr.detectChanges(); // Manually trigger change detection
      }
      return; // Exit early for non-logged-in users
    }
  
    // Logic for logged-in users (same as before)
    if (product.quantity > 0) {
      product.quantity -= 1;
  
      const cartItem = {
        userId: userId,
        productId: product.productId,
        quantity: product.quantity
      };
  
      this.cartService.updateCartItem(userId, product.productId, cartItem).subscribe(
        response => {
          product.quantity = response.quantity;
          this.cdr.detectChanges(); // Manually trigger change detection
          if (response.quantity === 0) {
            window.location.reload(); // Reload when quantity is zero
          }
        },
        error => {
          console.error('Failed to update product quantity in cart', error);
          this.toastr.error('Failed to update product quantity in cart. Please try again later.');
        }
      );
    }
  }
  

  // Proceed to Checkout
  checkout() {
    const userId = this.authService.getUserId();
    if (userId === null) {
      this.login();
      return;
    }
    this.router.navigate(['/Checkout']);
  }

  
  login() {
    this.dialog.open(LoginComponent, {
      width: '50%',
      height: '70%'
    });
  }

  // Continue Shopping
  continueShopping() {
    this.router.navigate(['/Products']);
  }
}
