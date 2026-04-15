import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { OrderService } from 'src/app/Services/order.service';
import { DeliveryDetailsComponent } from './delivery-details/delivery-details.component';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';

interface Order {
  orderId: number;
  order_number?: string;
  amount?: number;
  created_at?: string;
  paymentstatus?: string;
  paymentMethod?: string;
  status?: string;  // Changed from orderStatus to status
}

@Component({
  selector: 'app-ordersdetails',
  templateUrl: './ordersdetails.component.html',
  styleUrls: ['./ordersdetails.component.css']
})
export class OrdersdetailsComponent implements OnInit {
  dataSource = new MatTableDataSource<Order>();
  displayedColumns: string[] = ['Index', 'OrderId','date', 'amount', 'PaymentStatus', 'PaymentMethod','Option', 'AddDeliveryDetails', 'UpdateStatus'];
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
    this.orderService.getorders().subscribe({
      next: (response: any) => {
        this.orders = (response.data || []).map((orders: any) => ({
          orderId: orders.order_id,
          order_number: orders.order_number,
          amount: orders.total,
          created_at: orders.created_at,
          paymentstatus: orders.payment_status,
          paymentMethod: orders.payment_method,
          status: orders.order_status.name, // set status directly
        }));
        this.totalOrders = this.orders.length;
        this.updateDataSource();
      },
      error: err => {
        console.error('Error fetching orders:', err);
      }
    });
  }

  updateStatus(order: Order, newStatus: string): void {
    const payload = {
      orderId: order.orderId,
      name: newStatus,
      slug: newStatus.toLowerCase().replace(/\s+/g, '-'),
      status: true,
      created_At: new Date(),
      updated_At: new Date()
    };

    this.orderService.updateOrderStatus(order.orderId, payload).subscribe({
      next: (res) => {
        order.status = newStatus;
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

  openDeliveryDialog(order: any): void {
    const dialogRef = this.dialog.open(DeliveryDetailsComponent, {
      width: '600px',
      data: { orderId: order.orderId }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('Dialog closed with data:', result);
      }
    });
  }

  viewOrderDetails(orderId: number): void {
    this.router.navigate(['/order-details', orderId]);
  }
}