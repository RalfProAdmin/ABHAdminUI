import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { LoginComponent } from 'src/app/login/login.component';
import { AuthService } from 'src/app/Services/auth.service';
import { UserService } from 'src/app/Services/user.service';

@Component({
  selector: 'app-top-navbar',
  templateUrl: './top-navbar.component.html',
  styleUrls: ['./top-navbar.component.css']
})
export class TopNavbarComponent implements OnInit{
  isSidebarOpen = false;
  firstName: string = '';

  constructor(
    private router: Router,
    public authService: AuthService, 
    private userService: UserService,
        private dialog: MatDialog,
  ) {}

  ngOnInit(): void {
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen; // Toggle sidebar visibility
  }

  loadUserData() {
    const userId = this.authService.getUserId();
    if (userId) {
      this.userService.getUsers().subscribe(users => {
        const currentUser = users.find(user => user.userId === userId);
        if (currentUser) {
          this.firstName = currentUser.firstName;
        }
      });
    }
  }

  onMenuClick(): void {
    // Toggle menu or show sidebar (you can add logic here)
    console.log('Menu clicked');
  }

  onProfileClick(): void {
    // Navigate to profile or show profile menu (you can add logic here)
    this.router.navigate(['/profile']);
  }

  ekart() {
    this.router.navigate(['/Products']);
  }

  profiledetails() {
    this.router.navigate(['/Products']);
  }

  login() {
      this.dialog.open(LoginComponent, {
        width: '50%',
        height: '70%'
      });
    }

  logout() {
    this.authService.logout();
    this.router.navigate(['/Products']).then(() => {
      window.location.reload();
    });
  }
}
