import { Component } from '@angular/core';
import { ProductService } from 'src/app/Services/products.service';

@Component({
  selector: 'app-warehouse-dashboard',
  templateUrl: './warehouse-dashboard.component.html',
  styleUrls: ['./warehouse-dashboard.component.css']
})
export class WarehouseDashboardComponent {
  users: any[] = [];
  orders: any[] = [];
  products: any[] = [];

  constructor(private dataService: ProductService) { }

  ngOnInit(): void {
    this.dataService.fetchData().subscribe((data: any) => {
      this.users = data.users;
      this.orders = data.orders;
      this.products = data.products;
    });
  }

}
