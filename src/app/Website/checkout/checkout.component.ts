import { Component, EventEmitter, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CartService } from 'src/app/Services/cart.service';
import { AuthService } from 'src/app/Services/auth.service';
import { DeliveryaddressService } from 'src/app/Services/deliveryaddress.service';
import { MatDialog } from '@angular/material/dialog';
import { EditAddressComponent } from '../edit-address/edit-address.component';
import { ProductObject, checkout } from 'src/app/Admin/product-list/product.model';
import { MatSnackBar } from '@angular/material/snack-bar';
import { OrderService } from 'src/app/Services/order.service';
import { ProductService } from 'src/app/Services/products.service';
import { CheckoutOrder, Order, Product } from '../orders/order'; // Adjust path as per your structure
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

declare var Razorpay: any;

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  cartItems: checkout[] = [];
  addresses: any[] = [];
  showAddressForm = false;
  selectedAddress: any;
  selectedPaymentMethod!: string;
  addressUpdated: EventEmitter<any> = new EventEmitter<any>();

  constructor(
    private cartService: CartService,
    private authService: AuthService,
    private toastr: ToastrService,
    private deliveryaddressService: DeliveryaddressService,
    private dialog: MatDialog,
    private router: Router,
    private snackBar: MatSnackBar,
    private orderService: OrderService,
    private productService: ProductService,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.loadCart();
    this.loadAddresses();
  }

  loadCart() {
    const userId = this.authService.getUserId();
    if (userId) {
      this.cartService.getCart(userId).subscribe(
        (items: checkout[]) => {
          this.cartItems = items.filter(item => item.quantity > 0);
        },
        error => {
          console.error('Failed to load cart items', error);
          this.toastr.error('Failed to load cart items. Please try again later.');
        }
      );
    } else {
      console.error('User is not authenticated');
      this.toastr.error('User is not authenticated. Please log in.');
    }
  }

  loadAddresses() {
    const userId = this.authService.getUserId();
    if (userId) {
      this.deliveryaddressService.getDeliveryAddressByUserId(userId).subscribe(
        data => this.addresses = data,
        error => console.error('Error fetching delivery addresses', error)
      );
    } else {
      console.error('User is not authenticated');
    }
  }

  getTotalPrice() {
    return this.cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  }

  selectAddress(address: any) {
    this.selectedAddress = address;
    this.loadAddresses();
  }

  deleteAddress(address: any) {
    this.deliveryaddressService.deleteDeliveryAddress(address.addId).subscribe(
      () => {
        this.addresses = this.addresses.filter(a => a.addId !== address.addId);

        if (this.selectedAddress === address) {
          this.selectedAddress = null;
        }
      },
      error => console.error('Error deleting address', error)
    );
  }

  editAddress(address: any) {
    this.deliveryaddressService.getAddressById(address.addId).subscribe(
      (fetchedAddress: any) => {
        this.selectedAddress = fetchedAddress;
        this.showAddressForm = true;
      },
      error => {
        console.error('Error fetching address', error);
      }
    );
  }

  addAddress() {
    this.showAddressForm = true;
    this.selectedAddress = null;
  }

  closeAddressForm() {
    this.showAddressForm = false;
    this.selectedAddress = null;
  }

  handleAddressUpdated(updatedAddress: any) {
    this.loadAddresses();
    this.selectedAddress = updatedAddress;
    this.showAddressForm = false;
  }

  placeOrder() {
    if (!this.selectedAddress) {
      this.snackBar.open('Please select a delivery address.', 'Close', { 
        duration: 3000,
      });
      return;
    }

    if (!this.selectedPaymentMethod) {
      this.snackBar.open('Please select a payment method.', 'Close', { 
        duration: 3000,
      });
      return;
    }

    const userId = this.authService.getUserId();
    if (!userId) {
      this.toastr.error('User is not authenticated.');
      return;
    }

    const productIds = this.cartItems.map(item => item.productId).join(',');
    const cartIds = this.cartItems.map(cartItem => cartItem.cartId).join(',');
    const imageUrls = this.cartItems.map(cartItem => cartItem.imageUrl).join(',');
    const productNames = this.cartItems.map(item => item.productName).join(',');
    const quantities = this.cartItems.map(item => item.quantity.toString()).join(',');
    const prices = this.cartItems.map(item => (item.price * item.quantity).toString()).join(',');
    const deliverySpans = this.cartItems.map(cartItem => cartItem.deliverySpan).join(',');

    const totalAmount = this.getTotalPrice(); 

    const orderDetails: CheckoutOrder = {
      orderId: 0, 
      userId: userId,
      cartId: cartIds, 
      productId: productIds,
      productName: productNames,
      imageurl: imageUrls, 
      addressId: this.selectedAddress.addId, 
      paymentMethod: this.selectedPaymentMethod,
      price: totalAmount, 
      quantity: quantities,
      deliverySpan: deliverySpans, 
      fullName: this.selectedAddress.fullName,
      mobileNumber: this.selectedAddress.mobileNumber,
      pinCode: this.selectedAddress.pinCode,
      houseNo: this.selectedAddress.houseNo,
      areaDetails: this.selectedAddress.areaDetails,
      city: this.selectedAddress.city,
      state: this.selectedAddress.state,
      orderStatus: 'Order Placed',
      paymentStatus: this.selectedPaymentMethod === 'Cash on Delivery' ? 'Processed' : 'Success',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      showDetails: false,
      products: this.parseProducts(productIds, productNames, quantities, prices)
    };

    if (this.selectedPaymentMethod === 'Card' || this.selectedPaymentMethod === 'UPI' || this.selectedPaymentMethod === 'NetBanking') {
      this.initiatePayment(totalAmount, orderDetails);
    } else {
      
      this.orderService.addOrder(orderDetails).subscribe(
        () => {
          this.toastr.success('Order placed successfully!');
          this.router.navigate(['/ViewOrders']).then(() => {
            window.location.reload();
          });
        },
        error => {
          console.error('Failed to place order', error);
          this.toastr.error('Failed to place order. Please try again later.');
        }
      );
    }
  }

  initiatePayment(amount: number, orderDetails: CheckoutOrder) {
    this.http.post<{ orderId: string }>(`${environment.APIURL}/api/orders/initiate-payment`, { amount }).subscribe(
      response => {
        const options = {
          key: 'rzp_test_tMCsyVhqpT9yKj', 
          amount: amount * 100, 
          currency: 'INR',
          name: 'Ben Exports',
          description: 'Order Payment',
          order_id: response.orderId, 
          handler: (paymentResponse: any) => {
            this.verifyPayment(paymentResponse, orderDetails);
          },
          prefill: {
            name: this.authService.getfirstName(),
            email: this.authService.getUserEmail(), 
            contact: this.selectedAddress.mobileNumber,
          },
          notes: {
            address: this.selectedAddress.areaDetails,
          },
          theme: {
            color: '#a52f50'
          }
        };

        const rzp = new Razorpay(options);
        rzp.open();
      },
      error => {
        console.error('Failed to initiate payment', error);
        this.toastr.error('Failed to initiate payment. Please try again later.');
      }
    );
  }

  verifyPayment(paymentResponse: any, orderDetails: CheckoutOrder) {
    this.http.post(`${environment.APIURL}/api/orders/verify-payment`, paymentResponse).subscribe(
      () => {
        this.orderService.addOrder(orderDetails).subscribe(
          () => {
            this.toastr.success('Order placed successfully!');
            this.router.navigate(['/ViewOrders']).then(() => {
              window.location.reload();
            });
          },
          error => {
            console.error('Failed to place order', error);
            this.toastr.error('Failed to place order. Please try again later.');
          }
        );
      },
      error => {
        console.error('Payment verification failed', error);
        this.toastr.error('Payment verification failed. Please try again later.');
      }
    );
  }

  parseProducts(productIds: string, productNames: string, quantities: string, prices: string): Product[] {
    const ids = productIds.split(',');
    const names = productNames.split(',');
    const qtys = quantities.split(',').map(Number);
    const prcs = prices.split(',').map(Number);

    return ids.map((id, index) => ({
      productId: id, 
      productName: names[index],
      quantity: qtys[index],
      price: prcs[index],
      imageurl: '', 
      deliverySpan: 0 
    }));
  }
}
