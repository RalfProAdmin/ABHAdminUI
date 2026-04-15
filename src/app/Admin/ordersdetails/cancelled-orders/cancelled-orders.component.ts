import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { OrderService } from 'src/app/Services/order.service';
import { Order, OrderRefuntStatus } from 'src/app/Website/orders/order';
import { DeliveryDetailsComponent } from '../delivery-details/delivery-details.component';

@Component({
  selector: 'app-cancelled-orders',
  templateUrl: './cancelled-orders.component.html',
  styleUrls: ['./cancelled-orders.component.css']
})
export class CancelledOrdersComponent implements OnInit {
  dataSource = new MatTableDataSource<Order>();
  displayedColumns: string[] = ['Index', 'OrderId','date', 'amount', 'PaymentStatus', 'PaymentMethod','Option','UpdateStatus'];
  orders: Order[] = [];
  pageIndex = 0;
  pageSize = 3;
  totalOrders = 0;

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private orderService: OrderService,
    private dialog: MatDialog,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.getOrders();
  }

  getOrders(): void {
  this.orderService.getcancelledorders().subscribe({
    next: (response: any) => {
      this.orders = (response.data || []).map((o: any) => ({
        orderId: o.order_id,
        order_number: o.order_number,
        amount: o.total,
        created_at: o.created_at,
        paymentstatus: o.payment_status,
        paymentMethod: o.payment_method,
        status: o.order_status?.name,
        refund: o.refund
          ? {
              orderId: o.refund.orderId,
              refundId: o.refund.refundId,
              status: o.refund.status
            }
          : undefined
      }));

      this.totalOrders = this.orders.length;
      this.updateDataSource();
    },
    error: err => console.error(err)
  });
}


 updateStatus(orderrefundstatus: OrderRefuntStatus, newStatus: string): void {
  const payload = {
    orderId: orderrefundstatus.orderId,
    status: newStatus
  };

  this.orderService.updateOrderrefundStatus(payload).subscribe({
    next: () => {
      orderrefundstatus.status = newStatus; // ✅ update UI
      alert('Order status updated successfully');
    },
    error: err => {
      alert('Failed to update status');
      console.error(err);
    }
  });
}


  updateDataSource(): void {
    const startIndex = this.pageIndex * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.dataSource = new MatTableDataSource<Order>(this.orders.slice(startIndex, endIndex));
    if (this.paginator) {
      this.dataSource.paginator = this.paginator;
    }
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.updateDataSource();
  }

  // openDeliveryDialog(order: any): void {
  //   const dialogRef = this.dialog.open(DeliveryDetailsComponent, {
  //     width: '600px',
  //     data: { orderId: order.orderId }
  //   });

  //   dialogRef.afterClosed().subscribe(result => {
  //     if (result) {
  //       console.log('Dialog closed with data:', result);
  //     }
  //   });
  // }

  viewOrderrefoundDetails(orderId: number): void {
    this.router.navigate(['/order-refunddetails', orderId]);
  }
}
