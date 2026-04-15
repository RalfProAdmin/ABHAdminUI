import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private baseUrl = `${environment.APIURL}/api/Cart`;

  constructor(private http: HttpClient) {}

  addToCart(cartItem: any): Observable<any> {
    return this.http.post<any>(this.baseUrl, cartItem);
  }

  updateCartItem(userId: number, productId: number, cartItem: any): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/${userId}/${productId}`, cartItem);
  }
  

 // Change removeFromCart method in CartService
removeFromCart(userId: number | null, productId: number): Observable<any> {
  return this.http.delete<any>(`${this.baseUrl}/${userId}/${productId}`);
}


getCart(userId: number): Observable<any> {
  return this.http.get<any>(`${this.baseUrl}/${userId}`);
}

addToWishlist(cartItem: any): Observable<any> {
  return this.http.post<any>(this.baseUrl, cartItem);
}


}
