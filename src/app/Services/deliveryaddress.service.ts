import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DeliveryaddressService {

  private baseUrl = `${environment.APIURL}/api/DeliveryAddress`;

  constructor(private http: HttpClient) { }

  getDeliveryAddressByUserId(userId: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/Deliveryaddress/${userId}`);
  }

  getAddressById(addressId: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/${addressId}`);
  }

  saveDeliveryAddress(data: any): Observable<any> {
    return this.http.post<any>(this.baseUrl, data);
  }

  updateDeliveryAddress(addressId: number, data: any): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/${addressId}`, data);
  }

  deleteDeliveryAddress(addressId: number): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/${addressId}`);
  }
}
