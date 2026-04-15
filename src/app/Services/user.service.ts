import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../Admin/customers-list/user.model';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl = `${environment.APIURL}/api/User`;

  constructor(private http: HttpClient) { }

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }
  
  updateUserPhoneNumber(userId: number, mobileNumber: string): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/UpdatePhone/${userId}`, { userId, mobileNumber });
  }

  updateUserEmail(userId: number, email: string): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/UpdateEmail/${userId}`, { userId, email });
  }

  updateName(userId: number,firstName: string, lastName: string): Observable<void> {
   
    return this.http.put<void>(`${this.apiUrl}/UpdateName/${userId}`, { userId, firstName, lastName });
  }

  getUsersByPageNoAndSize(pageIndex: number, pageSize: number): Observable<{ userData: User[], userCount: number }> {
    const params = new HttpParams()
      .set('pageno', pageIndex.toString())
      .set('pageSize', pageSize.toString());

    return this.http.get<{ userData: User[], userCount: number }>(`${this.apiUrl}/PAGEn-Data`, { params });
  }
}
