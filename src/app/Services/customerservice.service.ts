import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CustomerserviceService {

  private baseUrl = `${environment.APIURL}/api/ContactUs`;

  constructor(private http: HttpClient) { }

  saveContactUs(data: any): Observable<any> {
    return this.http.post<any>(this.baseUrl, data);
  }
}
