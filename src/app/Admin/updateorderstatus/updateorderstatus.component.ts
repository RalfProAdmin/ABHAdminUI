import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { Order } from 'src/app/Website/orders/order';
import { OrderService } from 'src/app/Services/order.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-updateorderstatus',
  templateUrl: './updateorderstatus.component.html',
  styleUrls: ['./updateorderstatus.component.css']
})
export class UpdateorderstatusComponent implements OnInit {
  orders: Order[] = [];
  dataSource: MatTableDataSource<Order>;
  displayedColumns: string[] = ['orderId', 'UserName', 'statusUpdate', 'updateAction'];
  statuses: string[] = ['Order Placed', 'shipped', 'out for delivery', 'Delivered'];

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private orderService: OrderService, private snackBar: MatSnackBar) {
    this.dataSource = new MatTableDataSource<Order>(this.orders);
  }

  ngOnInit(): void {
    this.loadOrders();
    this.dataSource.paginator = this.paginator;
  }

  loadOrders(): void {
    this.orderService.getAllOrders().subscribe(
      (data: Order[]) => {
       
        this.orders = data.map(order => ({
          ...order,
          status: order.orderStatus || 'Order Placed'
        }));
        this.dataSource.data = this.orders;
      },
      error => {
        console.error('Error fetching orders:', error);
        this.snackBar.open('Error fetching orders.', 'Close', {
          duration: 3000,
        });
      }
    );
  }
  

  updateStatus(orderId: number, newStatus: string): void {
    this.orderService.updateOrderStatus(orderId, newStatus).subscribe(
        () => {
            console.log('Order status updated successfully.');
            this.snackBar.open('Order status updated successfully.', 'Close', {
                duration: 4000,
            });

            const order = this.orders.find(o => o.orderId === orderId);
            if (order) {
                order.orderStatus = newStatus;
                if (order.paymentMethod === 'Cash on Delivery' && newStatus === 'Delivered') {
                    order.paymentStatus = 'Success';
                }
            }
            this.dataSource.data = this.orders;
        },
        error => {
            console.error('Error updating order status:', error);
            this.snackBar.open('Error updating order status.', 'Close', {
                duration: 3000,
            });
        }
    );
}

  

}
