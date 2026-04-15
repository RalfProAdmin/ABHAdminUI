import { Component } from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/Services/auth.service';

@Component({
  selector: 'app-warehousenavbar',
  templateUrl: './warehousenavbar.component.html',
  styleUrls: ['./warehousenavbar.component.css']
})
export class WarehousenavbarComponent {
  selectedMenuItem: string = 'dashboard';
  isLoggedIn: boolean = false;

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.isLoggedIn = this.authService.isLoggedIn();
  }

  selectMenu(menu: string, sidenav: MatSidenav) {
    this.selectedMenuItem = menu;
    sidenav.close();
  }

  login() {
    this.router.navigate(['/adminlogin']);
  }

  logout() {
    this.authService.adminlogout();
    this.isLoggedIn = false;
    this.router.navigate(['/adminlogin']);
  }

}
