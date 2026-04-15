import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { NavbarComponent } from './navbar/navbar.component';
import { AuthGuard } from './Services/auth.guard';
import { CustomersListComponent } from './Admin/customers-list/customers-list.component';
import { SideNavComponent } from './Admin/side-nav/side-nav.component';
import { ViewProductsComponent } from './Website/view-products/view-products.component';
import { CartComponent } from './Website/cart/CartComponent';
import { MyaccountComponent } from './Website/myaccount/myaccount.component';
import { DeliveryaddressComponent } from './Website/deliveryaddress/deliveryaddress.component';
import { EditAddressComponent } from './Website/edit-address/edit-address.component';
import { EditAccountComponent } from './Website/edit-account/edit-account.component';
import { CategoriesComponent } from './Admin/categories/categories.component';
import { CheckoutComponent } from './Website/checkout/checkout.component';
import { ViewproductsbycategoriesComponent } from './Website/viewproductsbycategories/viewproductsbycategories.component';
import { ProfiledetailsComponent } from './Website/profiledetails/profiledetails.component';
import { ProductDetailsComponent } from './Website/product-details/product-details.component';
import { OrdersComponent } from './Website/orders/orders.component';
import { AdminnavbarComponent } from './Admin/adminnavbar/adminnavbar.component';
import { OrdersdetailsComponent } from './Admin/ordersdetails/ordersdetails.component';
import { AdminloginComponent } from './Admin/adminlogin/adminlogin.component';
import { AdminDashboardComponent } from './Admin/admin-dashboard/admin-dashboard.component';
import { CustomerserviceComponent } from './Website/customerservice/customerservice.component';
import { ViewOrdersComponent } from './Website/view-orders/view-orders.component';
import { WishlistComponent } from './Website/wishlist/wishlist.component';
import { OrderDetailspageComponent } from './Admin/ordersdetails/order-detailspage/order-detailspage.component';
import { ContactInfoComponent } from './Admin/contact-info/contact-info.component';
import { OrderRefunddetailsComponent } from './Admin/ordersdetails/order-refunddetails/order-refunddetails.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent }, 
  { path: 'customers-list', component: CustomersListComponent, canActivate: [AuthGuard] },
  { path: 'Products', component: ViewProductsComponent },
  { path: 'Admin-dashboard', component: SideNavComponent, canActivate: [AuthGuard] },
  { path: 'cart', component: CartComponent },
  { path: 'Myaccount', component: MyaccountComponent, canActivate: [AuthGuard] },
  { path: 'Deliveryaddress', component: DeliveryaddressComponent, canActivate: [AuthGuard] },
  { path: 'address', component: EditAddressComponent, canActivate: [AuthGuard] },
  { path: 'EditAccount', component: EditAccountComponent, canActivate: [AuthGuard] },
  { path: 'Categories', component: CategoriesComponent},
  { path: 'Checkout', component: CheckoutComponent, canActivate: [AuthGuard] },
  { path: 'productsbycategories/:categoryName/:categoryId', component: ViewproductsbycategoriesComponent},
  { path: 'Profiledetails', component: ProfiledetailsComponent, canActivate: [AuthGuard] },
  { path: 'productdetails/:productId', component: ProductDetailsComponent},
  { path: 'orders', component: OrdersComponent, canActivate: [AuthGuard] },
  {path: '', component: AdminloginComponent},
  {path: 'adminnavbar', component: AdminnavbarComponent, canActivate: [AuthGuard] },
  {path: 'ordersdetails', component: OrdersdetailsComponent},
  {path: 'AdminDashboard', component: AdminDashboardComponent},
  {path: 'Customerservice', component: CustomerserviceComponent},
  {path: 'ViewOrders', component: ViewOrdersComponent},
  {path: 'Wishlist', component: WishlistComponent},
  { path: 'order-details/:orderId', component: OrderDetailspageComponent },
  { path: 'order-refunddetails/:orderId', component: OrderRefunddetailsComponent },
  {path: 'contact-info', component: ContactInfoComponent, canActivate: [AuthGuard]},
  
  { path: 'viewproducts', component: ViewProductsComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }