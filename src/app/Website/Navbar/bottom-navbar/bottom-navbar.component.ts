import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NavbarComponent } from 'src/app/navbar/navbar.component';
import { CartService } from 'src/app/Services/cart.service';

@Component({
  selector: 'app-bottom-navbar',
  templateUrl: './bottom-navbar.component.html',
  styleUrls: ['./bottom-navbar.component.css']
})
export class BottomNavbarComponent implements OnInit  {
  cartItemCount: number = 0;

  constructor(
    private cartService: CartService,
    public router: Router, 
    private navbar: NavbarComponent
      ) { }

  ngOnInit(): void {
    this.navbar.getCartItemCount;
  }

  navigateToWishlist() {
    this.router.navigate(['/Wishlist']);
  }
  navigateToCart() {
    this.router.navigate(['/cart']);
  }
  navigateToHome() {
    this.router.navigate(['/Products']);
  }
}
