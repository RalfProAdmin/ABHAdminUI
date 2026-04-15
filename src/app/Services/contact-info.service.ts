import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface ContactInfo {
  enquiryMessage: string;
  emails: string[];
  mobileNumbers: string[];
}

@Injectable({
  providedIn: 'root'
})
export class ContactInfoService {

  private baseUrl = `${environment.APIURL}/api/ContactInfo`;
   constructor(private http: HttpClient) {}

  getContactInfo(): Observable<ContactInfo> {
    return this.http.get<ContactInfo>(this.baseUrl);
  }

  updateContactInfo(data: ContactInfo): Observable<any> {
    return this.http.post(this.baseUrl, data);
  }
}
