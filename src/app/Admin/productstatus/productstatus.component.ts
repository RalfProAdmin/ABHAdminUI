import { Component } from '@angular/core';
import { ProductService } from 'src/app/Services/products.service';


export interface ProductStatus {
  productId: number;
  productName: string;
  imageUrl: string;
  topSelling: boolean;
  trendingProduct: boolean;
  recentlyAdded: boolean;
}

@Component({
  selector: 'app-productstatus',
  templateUrl: './productstatus.component.html',
  styleUrls: ['./productstatus.component.css']
})
export class ProductstatusComponent {
  products: ProductStatus[] = [];
  filteredProducts: ProductStatus[] = [];
  searchText: string = '';

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProductstatus().subscribe((data) => {
      this.products = data;
      this.filteredProducts = data; // Initialize filtered list
    });
  }

  filterProducts(): void {
    this.filteredProducts = this.products.filter(product =>
      product.productName.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  updateStatus(product: ProductStatus): void {
    this.productService.updateProductStatus(product.productId, product.topSelling, product.trendingProduct, product.recentlyAdded)
      .subscribe(response => {
        console.log(response.message);
        alert("Product status updated successfully!");
      }, error => {
        console.error("Error updating status:", error);
        alert("Failed to update product status.");
      });
  }

}
