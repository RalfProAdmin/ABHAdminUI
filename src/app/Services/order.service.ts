import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order } from '../Website/orders/order'; 
import { environment } from 'src/environments/environment';
import { OrderFKResponseModel, OrderrefundFKResponseModel } from '../Admin/ordersdetails/delivery-details/order-fk-response.model';
import { Orders } from '../Admin/ordersdetails/order.interface';
import { Shipment } from '../Admin/ordersdetails/delivery-details/delivery-details.component';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private baseUrl = `${environment.APIURL}/api/orders`; 
  private ordapiUrl = `${environment.APIURL}/api`;
  apiUrl: any;

  constructor(private http: HttpClient) {}

  getAllOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.baseUrl}`);
  }

  getOrderById(id: number): Observable<Order> {
    return this.http.get<Order>(`${this.baseUrl}/${id}`);
  }

  addOrder(order: Order): Observable<Order> {
    return this.http.post<Order>(`${this.baseUrl}`, order);
  }

  deleteOrder(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  getOrdersByPageNoAndSize(pageIndex: number, pageSize: number): Observable<{ orderData: Order[], orderCount: number }> {
    const params = new HttpParams()
      .set('pageno', pageIndex.toString())
      .set('pageSize', pageSize.toString());

    return this.http.get<{ orderData: Order[], orderCount: number }>(`${this.baseUrl}/PAGEn-Data`, { params });
  }

  updateOrderStatus(orderId: number, statusData: any) {
    return this.http.put(`${this.ordapiUrl}/Ordercheckout/${orderId}`, statusData);
  }
  
  getorders(): Observable<Orders[]> {
    return this.http.get<Orders[]>(`${this.ordapiUrl}/Ordercheckout/all-orders`);
  }
  getcancelledorders(): Observable<Orders[]> {
    return this.http.get<Orders[]>(`${this.ordapiUrl}/Ordercheckout/cancelled-orders`);
  }
 getOrderDetailsByorderId(orderId: number): Observable<OrderFKResponseModel> {
    return this.http.get<OrderFKResponseModel>(`${this.ordapiUrl}/Ordercheckout/order-details/${orderId}`);
  }
getOrderrefundDetailsByorderId(orderId: number): Observable<OrderrefundFKResponseModel> {
    return this.http.get<OrderrefundFKResponseModel>(`${this.ordapiUrl}/Ordercheckout/order-refunddetails/${orderId}`);
  }
 addOrderdeliverydetails(shipmentDetails: Shipment): Observable<Shipment> {
    return this.http.post<Shipment>(`${this.ordapiUrl}/Ordercheckout`, shipmentDetails);
  }

  updateOrderDeliveryDetails(orderId: number, shipmentDetails: Shipment): Observable<any> {
    return this.http.put(`${this.ordapiUrl}/Ordercheckout/${orderId}`, shipmentDetails);
  }

 updateOrderrefundStatus(statusData: any) {
  return this.http.put(
    `${this.ordapiUrl}/Ordercheckout/update-refundstatus`,
    statusData
  );
}

  
}
