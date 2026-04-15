import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ProductObject } from 'src/app/Admin/product-list/product.model';
import { LoginComponent } from 'src/app/login/login.component';
import { AuthService } from 'src/app/Services/auth.service';
import { CartService } from 'src/app/Services/cart.service';
import { CategoriesService } from 'src/app/Services/categories.service';
import { ProductService } from 'src/app/Services/products.service';

@Component({
  selector: 'app-viewproductsbycategories',
  templateUrl: './viewproductsbycategories.component.html',
  styleUrls: ['./viewproductsbycategories.component.css']
})
export class ViewproductsbycategoriesComponent implements OnInit {
  @ViewChild('productFrm') productFrm!: NgForm;
  productObj: ProductObject = new ProductObject();
  products: ProductObject[] = [];
  isApiCallInProgress: boolean = false;

  categoryName: string;
  categoryId: number;
  selectedSortOption: string = 'name-asc';

  constructor(
    private productSrv: ProductService,
    private toastr: ToastrService,
    public dialog: MatDialog,
    private cartService: CartService,
    private authService: AuthService,
    private cdr: ChangeDetectorRef,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.categoryName = '';
    this.categoryId = 0;
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.categoryName = params['categoryName'];
      this.categoryId = +params['categoryId'];
      this.getProductsByCategory();
    });
  }

  getProductsByCategory() {
    this.isApiCallInProgress = true;
    this.productSrv.getProductsByCategory(this.categoryId).subscribe(
      (products: ProductObject[]) => {
        console.log('Products fetched:', products);
        this.products = products || [];
        this.sortProducts();
        this.isApiCallInProgress = false;
      },
      (error) => {
        this.toastr.error('Failed to fetch products by category. Please try again later.');
        this.isApiCallInProgress = false;
      }
    );
  }

  sortProducts() {
    if (this.selectedSortOption === 'name-asc') {
      this.products.sort((a, b) => a.productName.localeCompare(b.productName));
    } else if (this.selectedSortOption === 'name-desc') {
      this.products.sort((a, b) => b.productName.localeCompare(a.productName));
    } else if (this.selectedSortOption === 'price-asc') {
      this.products.sort((a, b) => a.price - b.price);
    } else if (this.selectedSortOption === 'price-desc') {
      this.products.sort((a, b) => b.price - a.price);
    }
  }

  addToCart(product: ProductObject) {
    const userId = this.authService.getUserId();
    if (userId === null) {
      this.openLoginDialog();
      return;
    }
    const cartItem = {
      userId: userId,
      productId: product.productId,
      quantity: 1
    };
    this.cartService.addToCart(cartItem).subscribe(
      response => {
        product.quantity = 1;
        window.location.reload();
      },
      error => {
        this.toastr.error('Failed to add product to cart. Please try again later.');
      }
    );
  }

  openLoginDialog() {
    const dialogRef = this.dialog.open(LoginComponent, {
      width: '50%',
      height: '70%'
    });
  }

  increaseQuantity(product: ProductObject, availability: string) {
    const maxAvailability = parseInt(availability, 10);
    if (product.quantity < maxAvailability) {
      const userId = this.authService.getUserId();
      if (userId === null) {
        this.toastr.error('User ID is invalid. Please log in again.');
        return;
      }

      product.quantity += 1;

      const cartItem = {
        userId: userId,
        productId: product.productId,
        quantity: product.quantity
      };

      this.cartService.updateCartItem(userId, product.productId, cartItem).subscribe(
        response => {
          product.quantity = response.quantity;
          window.location.reload();
        },
        error => {
          product.quantity -= 1;
          this.toastr.error('Failed to update product quantity in cart. Please try again later.');
        }
      );
    } else {
      this.toastr.warning('Reached maximum available quantity.');
    }
  }

  decreaseQuantity(product: ProductObject) {
    const userId = this.authService.getUserId();
    if (userId === null) {
      this.toastr.error('User ID is invalid. Please log in again.');
      return;
    }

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
          this.cdr.detectChanges();
          if (response.quantity === 0) {
            window.location.reload();
          }
        },
        error => {
          this.toastr.error('Failed to update product quantity in cart. Please try again later.');
        }
      );
    }
  }

  navigateToProductDetails(product: ProductObject) {
    this.router.navigate(['/productdetails', product.productId]);
  }
}
