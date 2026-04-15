import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { ProductService } from 'src/app/Services/products.service';
import { ProductObject } from './product.model';
import { ProductModalComponent } from '../product-modal/product-modal.component';
import { PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {
  @ViewChild('productFrm') productFrm!: NgForm;
  productObj: ProductObject = new ProductObject();
  filteredProductsList: ProductObject[] = [];
  isApiCallInProgress: boolean = false;
  first: number = 0;
  rows: number = 5; // Changed to 5 for pagination
  isSidePanelVisible: boolean = false;

  // Pagination properties
  pageIndex: number = 0;
  pageSize: number = 5;
  totalProducts: number = 0;

  constructor(
    private productSrv: ProductService,
    private toastr: ToastrService,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.getProducts();
  }

  getProducts() {
    this.isApiCallInProgress = true;
    this.productSrv.getProductsByPageNoAndSize(this.pageIndex + 1, this.pageSize).subscribe(
      (res: any) => {
        console.log('API Response:', res);
        if (res) {
          this.filteredProductsList = res.userData || [];
          this.totalProducts = res.productCount || 0;
        }
        this.isApiCallInProgress = false;
      },
      (error) => {
        console.error('Error fetching products:', error);
        this.toastr.error('Failed to fetch products. Please try again later.');
        this.isApiCallInProgress = false;
      }
    );
  }
  

  onSave() {
    if (!this.isApiCallInProgress) {
      this.isApiCallInProgress = true;
      this.productSrv.saveProduct(this.productObj).subscribe(
        (res: ProductObject) => {
          if (res.productName != null) {
            this.toastr.success('Product Created Successfully');
            this.getProducts();
          }
        },
        (err: any) => {
          this.toastr.error('Failed to save product. Please try again later.');
        },
        () => {
          this.isApiCallInProgress = false;
        }
      );
    }
  }

  onUpdate() {
    if (!this.isApiCallInProgress) {
      this.isApiCallInProgress = true;
      this.productSrv.updateProduct(this.productObj).subscribe(
        (res: ProductObject) => {
          if (res.productName != null) {
            this.toastr.success('Product Updated Successfully');
            this.getProducts();
          } else {
            this.toastr.error('Failed to update product');
          }
        },
        (err: any) => {
          this.toastr.error(err.message);
        },
        () => {
          this.isApiCallInProgress = false;
        }
      );
    }
  }

  onDelete(product: ProductObject) {
    const isDelete = confirm('Are you sure you want to delete?');
    if (isDelete) {
      this.productSrv.deleteProduct(product.productId).subscribe(
        (res: ProductObject | null) => {
          if (res && res.productName) { // Check if res is not null and has productName
            this.toastr.success('Product Deleted Successfully');
            this.getProducts(); // Refresh the product list immediately after deletion
          } else {
            this.toastr.error('Failed to delete product');
          }
        },
        (err: any) => {
          this.toastr.error('Failed to delete product');
        }
      );
    }
  }
  
  

  onEdit(product: ProductObject) {
    const dialogRef = this.dialog.open(ProductModalComponent, {
      width: '900px',
  maxHeight: '90vh',   // ✅ increase height
  disableClose: true,
      data: { ...product }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.productObj = result;
        this.onUpdate();
      }
    });
  }

  openProductModal() {
    const dialogRef = this.dialog.open(ProductModalComponent, {
      width: '60vw',
      data: new ProductObject()
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.productObj = result;
        this.onSave();
      }
    });
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.getProducts();
  }
}
