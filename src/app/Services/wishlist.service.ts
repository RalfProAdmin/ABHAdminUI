import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { WishlistObject } from '../Website/wishlist/wishlistItem';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  private baseUrl = `${environment.APIURL}/api/WishList`;

  constructor(private http: HttpClient) { }

  addToWishlist(wishlistItem: any): Observable<any> {
    return this.http.post<any>(this.baseUrl, wishlistItem);
  }
  

  getWishlist(userId: number): Observable<WishlistObject[]> {
    return this.http.get<any>(`${this.baseUrl}/${userId}`);
  }

  removeFromWishlist(wishId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${wishId}`);
  }

  getWishlistStatus(userId: number, productId: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/WishListstatus`, {
      params: { userid: userId.toString(), productId: productId.toString() }
    });
  }

  getWishlistId(userId: number, productId: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/wishlist/${userId}/${productId}`);
  }
  
  
  
  
}
