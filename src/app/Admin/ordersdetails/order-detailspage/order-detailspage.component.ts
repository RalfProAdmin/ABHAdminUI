import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OrderService } from 'src/app/Services/order.service';

@Component({
  selector: 'app-order-detailspage',
  templateUrl: './order-detailspage.component.html',
  styleUrls: ['./order-detailspage.component.css']
})
export class OrderDetailspageComponent implements OnInit {
  orderId!: number;
  orderDetails: any;
  shippingAddress: any;
  orderedProducts: any[] = [];
  deliveryDetails: any; // 👈 Added

  constructor(private route: ActivatedRoute, private orderService: OrderService) {}

  ngOnInit(): void {
    this.orderId = +this.route.snapshot.paramMap.get('orderId')!;
    this.getOrderDetails();
    console.log('Order ID:', this.orderId);
  }

  getOrderDetails(): void {
    this.orderService.getOrderDetailsByorderId(this.orderId).subscribe({
      next: (response: any) => {
        this.orderedProducts = response.orderedProducts;
        this.shippingAddress = response.shippingAddress;
        this.deliveryDetails = response.deliveryDetails; // 👈 Added
      },
      error: err => {
        console.error('Error fetching order details:', err);
      }
    });
  }
}