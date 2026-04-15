import { Component, OnInit } from '@angular/core';
import { ProductObject } from 'src/app/Admin/product-list/product.model';
import { WishlistService } from 'src/app/Services/wishlist.service';
import { CartService } from 'src/app/Services/cart.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/Services/auth.service';
import { WishlistObject } from './wishlistItem';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-wishlist',
  templateUrl: './wishlist.component.html',
  styleUrls: ['./wishlist.component.css']
})
export class WishlistComponent {
  wishlistItems: WishlistObject[] = [];

  constructor(
    private wishlistService: WishlistService,
    private cartService: CartService,
    private toastr: ToastrService,
    private router: Router,
    private snackBar: MatSnackBar,
    private authService: AuthService,
  ) {}

  ngOnInit(): void {
    this.getWishlistItems();
  }

  getWishlistItems() {
    const userId = this.authService.getUserId(); // Define userId here

    if (userId !== null) { // Ensure userId is not null
      this.wishlistService.getWishlist(userId).subscribe(
        (items: WishlistObject[]) => {
          this.wishlistItems = items || [];
        },
        (error) => {
          
        }
      );
    } else {
      this.toastr.error('User ID not found. Please log in again.');
    }
  }

  addToCart(product:WishlistObject) {
    const userId = this.authService.getUserId();
    const cartItem = {
      userId: userId,
      productId: product.productId,
      quantity: 1
    };
    this.cartService.addToCart(cartItem).subscribe(
      response => {
        this.removeFromWishlist(product);
        window.location.reload();
        this.snackBar.open('Added to Cart', 'Close', {
          duration: 5000,
        });
      },
      error => {
        this.toastr.error('Failed to add product to cart. Please try again later.');
      }
    );
  }

  removeFromWishlist(product: WishlistObject) {
    const wishId = product.wishId; 
    this.wishlistService.removeFromWishlist(wishId).subscribe(
      () => {
        this.wishlistItems = this.wishlistItems.filter(item => item.wishId !== wishId);
        this.snackBar.open('Removed from wishlist', 'Close', {
          duration: 2000,
        });
      },
      (error) => {
        
      }
    );
  }
  

  navigateToProductDetails(product: ProductObject) {
    this.router.navigate(['/productdetails', product.productId]);
  }

}
