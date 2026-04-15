import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../Services/auth.service';
import { CartService } from '../Services/cart.service';
import { CategoriesService } from '../Services/categories.service';
import { MatDialog } from '@angular/material/dialog';
import { LoginComponent } from '../login/login.component';
import { UserService } from '../Services/user.service';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  menuOpened: boolean = false;
  hoveredCategory: any = null;
  hoveredSubCategory: any = null;
  cartItemCount: number = 0;
  categories: any[] = [];
  categoryId!: number;
  firstName: string = '';
  loginSubscription: any;
  searchProductName: string = '';
  menuTimeout: any;
  navbarColor: string = ''; // Default navbar color
  isMobile: boolean = false;
  mobileMenuOpened: boolean = false;
  
  constructor(
    public router: Router, 
    public authService: AuthService, 
    private cartService: CartService,
    private categoriesService: CategoriesService,
    private dialog: MatDialog,
    private userService: UserService,
    private cookieService: CookieService
  ) {}

  ngOnInit(): void {
    this.getCartItemCount();
    this.loadCategories();
    this.loadUserData();
    this.loginSubscription = this.authService.loginEvent.subscribe(() => {
      this.loadUserData();
    });
    this.navbarColor = localStorage.getItem('navbarColor') || this.navbarColor; // Load navbar color from local storage
    console.log("Navbar color on init: ", this.navbarColor);

    this.checkScreenSize();
    window.addEventListener('resize', this.checkScreenSize.bind(this));
  }

  toggleMobileMenu(): void {
  this.mobileMenuOpened = !this.mobileMenuOpened;
}

  checkScreenSize() {
    this.isMobile = window.innerWidth <= 768; // Adjust the width as needed for your mobile view
  }

  updateNavbarColor(newColor: string) {
    this.navbarColor = newColor; // Update the navbar color
    console.log("Navbar color updated to: ", this.navbarColor); // Debugging output
  }

  login() {
    this.dialog.open(LoginComponent, {
      width: '50%',
      height: '70%'
    });
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/Products']).then(() => {
      window.location.reload();
    });
  }

  ekart() {
    //this.router.navigate(['/adminlogin']);
  }

  getCartItemCount() {
    const userId = this.authService.getUserId();
  
    if (userId) {
      this.cartService.getCart(userId).subscribe(
        (items: any[]) => {
          this.cartItemCount = items.length; // Set count to number of unique items
        },
        error => {
          console.error('Failed to load cart items', error);
        }
      );
    } else {
      const cookieData = this.cookieService.getAll();
      const uniqueItems = Object.keys(cookieData).length; // Count unique items based on cookies
      this.cartItemCount = uniqueItems; // Set cart item count to the number of unique items
    }
  }

  loadCategories() {
    this.categoriesService.getCategories().subscribe(
      data => {
        this.categories = data.sort((a: any, b: any) => a.priority - b.priority);
      },
      error => {
        console.error('Failed to load categories', error);
      }
    );
  }

  loadUserData() {
    const userId = this.authService.getUserId();
    if (userId) {
      this.userService.getUsers().subscribe(users => {
        const currentUser = users.find(user => user.userId === userId);
        if (currentUser) {
          this.firstName = currentUser.firstName;
        }
      });
    }
  }

  getRouterLink(categoryName: string): string {
    return categoryName.toLowerCase().replace(/ & | /g, '-');
  }

  onSearch() {
    console.log('Search initiated with term:', this.searchProductName);
    this.router.navigate(['/Products'], { queryParams: { search: this.searchProductName } });
  }

  navigateToWishlist() {
    this.router.navigate(['/Wishlist']);
  }

  navigateToCart() {
    this.router.navigate(['/cart']);
  }

  toggleMenu(isOpen: boolean): void {
    clearTimeout(this.menuTimeout);
    this.menuOpened = isOpen;
    if (isOpen) {
      this.menuTimeout = setTimeout(() => {
        this.menuOpened = true;
      }, 200); // Adjust delay as needed
    } else {
      this.menuTimeout = setTimeout(() => {
        this.menuOpened = false;
      }, 200); // Adjust delay as needed
    }
  }

  onMouseEnterCategory(category: any) {
    this.hoveredCategory = category;
  }
  
  onMouseLeaveCategory() {
    this.hoveredCategory = null;
  }
  
  onMouseEnterSubCategory(subCategory: any) {
    this.hoveredSubCategory = subCategory;
  }
  
  onMouseLeaveSubCategory() {
    this.hoveredSubCategory = null;
  }
}
