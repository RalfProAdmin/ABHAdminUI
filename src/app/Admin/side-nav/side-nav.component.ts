import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-side-nav',
  templateUrl: './side-nav.component.html',
  styleUrls: ['./side-nav.component.css']
})
export class SideNavComponent {
  selectedMenuItem: string | null = 'dashboard';

  constructor(private router: Router) {}

  showDashboard() {
    this.selectedMenuItem = 'dashboard';
  }

  showProducts() {
    this.selectedMenuItem = 'products';
  }

  showOrders() {
    this.selectedMenuItem = 'orders';
  }

  showCustomers() {
    this.selectedMenuItem = 'customers';
  }

  Categories() {
    this.selectedMenuItem = 'Categories';
  }
  showContactInfo() {
    this.selectedMenuItem = 'contactinfo';
  }
  showCancelledOrders() {
    this.selectedMenuItem = 'cancelledorders';
  }

}
