import { Injectable, NgZone } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, Subject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { LoginModel, LoginResponse } from '../Modals/Loginmodels';
import { MatDialog } from '@angular/material/dialog';
import { LoginComponent } from '../login/login.component';
import { CookieService } from 'ngx-cookie-service';
import { environment } from 'src/environments/environment'; 

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = `${environment.APIURL}/api/Auth`;
  private UserUrl = `${environment.APIURL}/api`;
  private timeoutPeriod: number = 45 * 60 * 1000; // 45 minutes
  private timeoutId: any;
  public loginEvent = new Subject<void>();

  constructor(private http: HttpClient, private router: Router, private dialog: MatDialog, private ngZone: NgZone,private cookieService: CookieService) {}

  login(request: LoginModel): Observable<LoginResponse> {
    let formData: FormData = new FormData();
    formData.append('Email', request.Email);
    formData.append('Password', request.Password);
    return this.http.post<LoginResponse>(`${this.baseUrl}/loginFK`, formData).pipe(
      tap(response => {
        this.storeUserData(response);
        // this.startTimeout(); 
        this.loginEvent.next();
      })
    );
  }

  register(user: any): Observable<any> {
    return this.http.post<any>(`${this.UserUrl}/User`, user);
  }

  logout(): void {
    console.log('Logging out...');
    sessionStorage.removeItem('user');
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('firstName');
    sessionStorage.removeItem('role');
    this.router.navigate(['/Products']);
  }
  
  adminlogout(): void {
    console.log('Logging out...');
    sessionStorage.removeItem('user');
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('firstName');
    sessionStorage.removeItem('role');
    sessionStorage.removeItem('adminToken');
    sessionStorage.removeItem('token');
    this.router.navigate(['adminlogin']),{ replaceUrl : true};
  }

  storeToken(token: string, isAdmin: boolean = false): void {
    if (isAdmin) {
      sessionStorage.setItem('adminToken', token);
    } else {
      sessionStorage.setItem('token', token);
    }
  }

  getToken(isAdmin: boolean = false): string | null {
    return isAdmin ? sessionStorage.getItem('adminToken') : sessionStorage.getItem('token');
  }

  isLoggedIn(isAdmin: boolean = false): boolean {
    const token = isAdmin ? sessionStorage.getItem('adminToken') : sessionStorage.getItem('token');
    return !!token;
  }

  storeUserData(response: LoginResponse, isAdmin: boolean = false): void {
    if (isAdmin) {
      sessionStorage.setItem('adminToken', response.token);
      sessionStorage.setItem('adminUser', response.userId.toString());
      sessionStorage.setItem('adminRole', response.roleId.toString());
      sessionStorage.setItem('adminFirstName', response.firstName);
    } else {
      sessionStorage.setItem('token', response.token);
      sessionStorage.setItem('user', response.userId.toString());
      sessionStorage.setItem('role', response.roleId.toString());
      sessionStorage.setItem('firstName', response.firstName);
      sessionStorage.setItem('email', response.email);
    }
  }

  getproductdetails(){

    this.cookieService.getAll();
  }

  getUserId(isAdmin: boolean = false): number | null {
    const user = isAdmin ? sessionStorage.getItem('adminUser') : sessionStorage.getItem('user');
    if (user) {
      return user ? Number(user) : null;
    }
    return null;
  }

  getfirstName(isAdmin: boolean = false): string | null {
    return isAdmin ? sessionStorage.getItem('adminFirstName') : sessionStorage.getItem('firstName');
  }

  getRoleId(isAdmin: boolean = false): number | null {
    const role = isAdmin ? sessionStorage.getItem('adminRole') : sessionStorage.getItem('role');
    if (role) {
      return role ? Number(role) : null;
    }
    return null;
  }

  // private startTimeout(): void {
  //   if (this.timeoutId) {
  //     clearTimeout(this.timeoutId);
  //   }
  //   this.timeoutId = setTimeout(() => {
  //     this.ngZone.run(() => this.logout());
  //   }, this.timeoutPeriod);
  // }

  getUserEmail(): string | null {
    return sessionStorage.getItem('email');
  }
  
}
