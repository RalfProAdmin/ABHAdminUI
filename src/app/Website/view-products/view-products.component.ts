import { Component, OnInit, ViewChild, ChangeDetectorRef } from '@angular/core';
import { NgForm } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { ProductService } from 'src/app/Services/products.service';
import { CartService } from 'src/app/Services/cart.service';
import { AuthService } from 'src/app/Services/auth.service';
import { ProductcategoryObject } from 'src/app/Admin/product-list/product.model';
import { Router, ActivatedRoute } from '@angular/router';
import { LoginComponent } from 'src/app/login/login.component';
import { CategoriesService } from 'src/app/Services/categories.service';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { formatDate } from '@angular/common';

@Component({
  selector: 'app-view-products',
  templateUrl: './view-products.component.html',
  styleUrls: ['./view-products.component.css']
})
export class ViewProductsComponent implements OnInit {
  @ViewChild('productFrm') productFrm!: NgForm;
  productObj: ProductcategoryObject = new ProductcategoryObject();
  filteredProductsByCategory: { [key: string]: ProductcategoryObject[] } = {};
  filteredProductsList: ProductcategoryObject[] = [];
  isApiCallInProgress: boolean = false;
  searchProductName: string = '';
  selectedSortOption: string = 'name-asc';
  banner = [
    {
      imageUrl: 'assets/bookstore4.png',
    },
    {
      
      imageUrl: 'assets/bookstore5.png',
    }
  ];
  gridCols: number = 4;

  categories: { id: number, name: string }[] = [];
  sortData : any;
  listCount : number = 0;
  totalListCount : number = 0;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private productSrv: ProductService,
    private toastr: ToastrService,
    public dialog: MatDialog,
    private cartService: CartService,
    private authService: AuthService,
    private categorieservice: CategoriesService,
    private cdr: ChangeDetectorRef,
    private breakpointObserver: BreakpointObserver
  ) {
    this.breakpointObserver.observe([
      Breakpoints.XSmall,
      Breakpoints.Small,
      Breakpoints.Medium,
      Breakpoints.Large
    ]).subscribe(result => {
      if (result.breakpoints[Breakpoints.XSmall]) {
        this.gridCols = 1; // 1 column for extra small screens
      } else if (result.breakpoints[Breakpoints.Small]) {
        this.gridCols = 2; // 2 columns for small screens
      } else if (result.breakpoints[Breakpoints.Medium]) {
        this.gridCols = 3; // 3 columns for medium screens
      } else {
        this.gridCols = 4; // 4 columns for large screens
      }
    });
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.searchProductName = params['search'] || '';
      this.getProducts();
      this.getCategories();
    });
  }

  getCategories() {
    this.categorieservice.getCategories().subscribe(
      (categories: { id: number, name: string }[]) => {
        this.categories = categories;
        //console.log('Fetched Categories:', this.categories); // Log categories
      },
      (error) => {
        this.toastr.error('Failed to fetch categories. Please try again later.');
        console.error('Fetch categories error:', error);
      }
    );
  }
  
  getProducts() {
    const userId = this.authService.getUserId();

    if (this.searchProductName.trim() !== '') {
      this.productSrv.searchProductsByName(this.searchProductName).subscribe(
        (products: ProductcategoryObject[]) => {
          this.handleProductResponse(products);
        },
        (error) => {
          this.toastr.error('Failed to search products. Please try again later.');
          console.error('Search products error:', error);
        }
      );
    } else {
      this.productSrv.getProducts().subscribe(
        (products: ProductcategoryObject[]) => {
          //console.log('Fetched Products:', products); // Log fetched products
          this.handleProductResponse(products);
          if (userId != null) {
            this.updateCartQuantities(userId);
          }
        },
        (error) => {
          this.toastr.error('Failed to fetch products. Please try again later.');
          console.error('Fetch products error:', error);
        }
      );
    }
  }

  handleProductResponse(products: ProductcategoryObject[]) {
    this.filteredProductsList = products || [];
    this.filteredProductsByCategory = {};

    // Group products by level1CategoryName
    this.filteredProductsList.forEach(product => {
      const categoryName = product.level1CategoryName;
      //console.log('Product Category:', categoryName); // Log category
      if (!this.filteredProductsByCategory[categoryName]) {
        this.filteredProductsByCategory[categoryName] = [];
      }
      this.filteredProductsByCategory[categoryName].push(product);
    });

    this.sortProducts();
  }

  updateCartQuantities(userId: number) {
    this.cartService.getCart(userId).subscribe(
      (cartItems: any[]) => {
        this.filteredProductsList.forEach(product => {
          const cartItem = cartItems.find(item => item.productId === product.productId);
          product.quantity = cartItem ? cartItem.quantity : 0;
        });
        this.sortProducts();
      },
      (error) => {
        this.toastr.error('Failed to fetch cart items. Please try again later.');
        console.error('Fetch cart items error:', error);
      }
    );
  }

  sortProducts() {
    switch (this.selectedSortOption) {
      case 'name-asc':
        this.filteredProductsList.sort((a, b) => a.productName.localeCompare(b.productName));
        break;
      case 'name-desc':
        this.filteredProductsList.sort((a, b) => b.productName.localeCompare(a.productName));
        break;
      case 'price-asc':
        this.filteredProductsList.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        this.filteredProductsList.sort((a, b) => b.price - a.price);
        break;
    }

    this.filteredProductsByCategory = {};
    this.filteredProductsList.forEach(product => {
      const categoryName = product.level1CategoryName;
      if (!this.filteredProductsByCategory[categoryName]) {
        this.filteredProductsByCategory[categoryName] = [];
      }
      this.filteredProductsByCategory[categoryName].push(product);
    });

    this.filteredProductsByCategory = this.getRecordsByRange(this.listCount, this.filteredProductsByCategory);
  }

  addToCart(product: ProductcategoryObject) {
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

  navigateToProductDetails(product: ProductcategoryObject) {
    this.router.navigate(['/productdetails', product.productId]);
  }

  getRecordsByRange(sortSize: number, fromData: any): any {
    const pageSize = 4;
    const currentPage = sortSize;
    let data: { [key: string]: any[] } = {};

    for (let category in fromData) {
        if (fromData.hasOwnProperty(category)) {
            const categoryData = fromData[category];
            const start = currentPage * pageSize;
            const end = start + pageSize;

            data[category] = categoryData.slice(start, end);
        }
    }
    return data;
  }
}
