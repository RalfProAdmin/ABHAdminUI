import { Component, OnInit } from '@angular/core';
import { AuthService } from './Services/auth.service';
import { NavigationEnd, Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'EkartAng';
  roleId: number | null = null;
  showLogin: boolean = true;

  constructor(private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.roleId = this.authService.getRoleId();
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.showLogin = !( this.roleId != 1 );
      }
    });
  }
}
