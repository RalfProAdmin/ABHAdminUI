import { Component, OnInit } from '@angular/core';
import { OrderService } from 'src/app/Services/order.service';
import { AuthService } from 'src/app/Services/auth.service';
import { Order, Product } from '../orders/order'; // Adjust path as per your structure

@Component({
  selector: 'app-view-orders',
  templateUrl: './view-orders.component.html',
  styleUrls: ['./view-orders.component.css']
})
export class ViewOrdersComponent implements OnInit {
  currentOrders: Order[] = [];
  pastOrders: Order[] = [];
  showPastOrders: boolean = false;

  constructor(
    private orderService: OrderService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders() {
    const userId = this.authService.getUserId();
    if (!userId) {
      console.error('User is not authenticated');
      return;
    }

    this.orderService.getAllOrders().subscribe(
      orders => {
        const userOrders = orders.filter(order => order.userId === userId).map(order => ({
          ...order,
          showDetails: false,
          products: this.parseProducts(order.productId, order.productName, order.quantity)
        }));

        this.currentOrders = userOrders.filter(order => order.orderStatus !== 'Delivered');
        this.pastOrders = userOrders.filter(order => order.orderStatus === 'Delivered');

        console.log('Current Orders:', this.currentOrders);
        console.log('Past Orders:', this.pastOrders);
      },
      error => console.error('Failed to load orders', error)
    );
  }

  parseProducts(productIds: string, productNames: string, quantities: string): Product[] {
    const ids = productIds.split(',');
    const names = productNames.split(',');
    const quantitiesArr = quantities.split(',');

    // Ensure arrays are of the same length
    const maxLength = Math.max(ids.length, names.length, quantitiesArr.length);

    return ids.map((id, index) => ({
      productId: id.trim(),
      productName: names[index].trim(),
      quantity: parseInt(quantitiesArr[index].trim(), 10)
    }));
  }

  splitImages(imageUrls: string): string[] {
    return imageUrls ? imageUrls.split(/,(?=\s*https?:\/\/)/).map(url => url.trim()) : [];
  }

  toggleOrderDetails(order: Order) {
    order.showDetails = !order.showDetails;
  }

  togglePastOrders() {
    this.showPastOrders = !this.showPastOrders;
  }

  isAfterStatus(status1: string, status2: string): boolean {
    const statuses = ['Order Placed', 'shipped', 'out for delivery', 'Delivered'];
    return statuses.indexOf(status2) > statuses.indexOf(status1);
  }
}
