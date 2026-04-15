import { CanActivate, RouterStateSnapshot, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    // Perform your authentication logic here using the isLoggedIn method
    if (this.authService.isLoggedIn()) {
      return true; // Allow access to the route if the user is logged in
    } else {
      
      this.router.navigate(['/login']);
      return false;
    }
  }
}
