// product.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ProductcategoryObject, ProductObject } from '../Admin/product-list/product.model';
import { environment } from 'src/environments/environment';
import { ProductStatus } from '../Admin/productstatus/productstatus.component';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl: string = `${environment.APIURL}/api/Product`; // Your API URL

  constructor(private http: HttpClient) {}

  // Fetch all products
  getProducts(): Observable<any> {
    return this.http.get<any>(this.apiUrl).pipe(
      catchError(this.handleError)
    );
  }

  fetchData(): Observable<any> {
    return this.http.get(`${environment.APIURL}/api/Product/recent-data`);
  }

  getProductById(productId: number): Observable<ProductObject> {
    return this.http.get<any>(`${this.apiUrl}/${productId}`).pipe(
      catchError(this.handleError)
    );
  }

  // Save a new product
  saveProduct(product: ProductObject): Observable<ProductObject> {
    return this.http.post<ProductObject>(this.apiUrl, product).pipe(
      catchError(this.handleError)
    );
  }

  // Update an existing product
  updateProduct(product: ProductObject): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${product.productId}`, product).pipe(
      catchError(this.handleError)
    );
  }

  // Delete a product by ID
  deleteProduct(productId: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${productId}`).pipe(
      catchError(this.handleError)
    );
  }

  // Handle API errors
  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An error occurred';
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    console.error(errorMessage);
    return throwError(errorMessage);
  }

  getProductsByPageNoAndSize(pageIndex: number, pageSize: number): Observable<{ productData: ProductObject[], productCount: number }> {
    const params = new HttpParams()
      .set('pageno', pageIndex.toString())
      .set('pageSize', pageSize.toString());

    return this.http.get<{ productData: ProductObject[], productCount: number }>(`${this.apiUrl}/PAGEn-Data`, { params });
  }

  // product.service.ts

searchProductsByName(productName: string): Observable<ProductcategoryObject[]> {
  return this.http.get<ProductcategoryObject[]>(`${this.apiUrl}/Search`, { params: { productName } }).pipe(
    catchError(this.handleError)
  );
}

getProductsByCategory(categoryId: number): Observable<ProductObject[]> {
  return this.http.get<ProductObject[]>(`${this.apiUrl}/category/${categoryId}`);
}

getProductstatus(): Observable<ProductStatus[]> {
  return this.http.get<any>(`${this.apiUrl}/statuses`).pipe(
    catchError(this.handleError)
  );
}
updateProductStatus(productId: number, topSelling: boolean, trendingProduct: boolean, recentlyAdded: boolean): Observable<any> {
  const url = `${this.apiUrl}/update-status`; 
  const requestBody = {
    productId,
    topSelling,
    trendingProduct,
    recentlyAdded
  };

  return this.http.post<any>(url, requestBody).pipe(
    catchError(this.handleError)
  );
}

}
