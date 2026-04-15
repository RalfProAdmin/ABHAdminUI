import { Component, OnInit } from '@angular/core';
import { ProductService } from 'src/app/Services/products.service';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {

  users: any[] = [];
  orders: any[] = [];
  products: any[] = [];

  constructor(private dataService: ProductService) { }

  ngOnInit(): void {
    this.dataService.fetchData().subscribe((data: any) => {
      this.users = data.users;
      this.products = data.products;
    });
  }
}