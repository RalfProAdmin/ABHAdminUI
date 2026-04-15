import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/Services/auth.service';
import { MatSidenav } from '@angular/material/sidenav';

@Component({
  selector: 'app-adminnavbar',
  templateUrl: './adminnavbar.component.html',
  styleUrls: ['./adminnavbar.component.css']
})
export class AdminnavbarComponent {
  selectedMenuItem: string = 'dashboard';
  isLoggedIn: boolean = false;
  
  navbarColor: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.isLoggedIn = this.authService.isLoggedIn();
    this.navbarColor = localStorage.getItem('navbarColor') || this.navbarColor; // Load navbar color from local storage
    console.log("Navbar color on init: ", this.navbarColor);
  }

  updateNavbarColor(newColor: string) {
    this.navbarColor = newColor; // Update the navbar color
    console.log("Navbar color updated to: ", this.navbarColor); // Debugging output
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
