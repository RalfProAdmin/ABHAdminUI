import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CategoriesService {
  private baseUrl = `${environment.APIURL}/api/Categories`;

  constructor(private http: HttpClient) {}

  getCategories(): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl);
  }

  getCategoryById(categoryId: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/${categoryId}`);
  }

  createCategory(categoryData: any): Observable<any> {
    return this.http.post<any>(this.baseUrl, categoryData);
  }

  updateCategory(categoryId: number, categoryData: any): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/${categoryId}`, categoryData);
  }

  deleteCategory(categoryId: number): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/${categoryId}`);
  }

  getCart(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}`);
  }
}
