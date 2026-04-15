import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OrderService } from 'src/app/Services/order.service';

@Component({
  selector: 'app-order-refunddetails',
  templateUrl: './order-refunddetails.component.html',
  styleUrls: ['./order-refunddetails.component.css']
})
export class OrderRefunddetailsComponent implements OnInit {
  orderId!: number;
  shippingAddress: any;
  orderedProducts: any[] = [];
  refundDetails: any; // ✅ correct name

  constructor(
    private route: ActivatedRoute,
    private orderService: OrderService
  ) {}

  ngOnInit(): void {
    this.orderId = +this.route.snapshot.paramMap.get('orderId')!;
    this.getOrderDetails();
  }

  getOrderDetails(): void {
    this.orderService.getOrderrefundDetailsByorderId(this.orderId).subscribe({
      next: (response: any) => {
        this.orderedProducts = response.orderedProducts;
        this.shippingAddress = response.shippingAddress;
        this.refundDetails = response.orderRefundDetails; // ✅ FIXED
      },
      error: err => {
        console.error('Error fetching order details:', err);
      }
    });
  }
}
