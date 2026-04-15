import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatToolbarModule } from '@angular/material/toolbar';
import { ToastrModule } from 'ngx-toastr';
import { PaginatorModule } from 'primeng/paginator';
import { EditorModule } from 'primeng/editor';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule} from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CustomersListComponent } from './Admin/customers-list/customers-list.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ProductsComponent } from './Admin/product-list/products.component';
import { ProductModalComponent } from './Admin/product-modal/product-modal.component';
import { NavbarComponent } from './navbar/navbar.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { LoginComponent } from './login/login.component';

import { MatBadgeModule } from '@angular/material/badge';
import { MatCardModule } from '@angular/material/card';

import { JwtModule, JwtHelperService } from '@auth0/angular-jwt';
import { SideNavComponent } from './Admin/side-nav/side-nav.component';
import { ViewProductsComponent } from './Website/view-products/view-products.component';
import { CartComponent } from './Website/cart/CartComponent';
import { MyaccountComponent } from './Website/myaccount/myaccount.component';
import { DeliveryaddressComponent } from './Website/deliveryaddress/deliveryaddress.component';
import { EditAddressComponent } from './Website/edit-address/edit-address.component';
import { EditAccountComponent } from './Website/edit-account/edit-account.component';
import { NamedialogComponent } from './Website/namedialog/namedialog.component';
import { PhonedialogComponent } from './Website/phonedialog/phonedialog.component';
import { EmaildialogComponent } from './Website/emaildialog/emaildialog.component';
import { CategoriesComponent } from './Admin/categories/categories.component';
import { CategorydialogComponent } from './Admin/categorydialog/categorydialog.component';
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
import { AuthInterceptor } from './auth.interceptor';
import { UpdateorderstatusComponent } from './Admin/updateorderstatus/updateorderstatus.component';
import { WarehouseDashboardComponent } from './Warehouse/warehouse-dashboard/warehouse-dashboard.component';
import { WarehousenavbarComponent } from './Warehouse/warehousenavbar/warehousenavbar.component';
import { WishlistComponent } from './Website/wishlist/wishlist.component';
import { CdkTreeModule } from '@angular/cdk/tree';
import { MatTreeModule } from '@angular/material/tree';
import { CookieService } from 'ngx-cookie-service';
import { ConfirmationDialogComponentComponent } from './Admin/confirmation-dialog.component/confirmation-dialog.component.component';
import { ColorpickerComponent } from './Admin/colorpicker/colorpicker.component';
import { ColorPickerModule } from 'ngx-color-picker';
import { BannerComponent } from './Website/banner/banner.component';
import { CategoriesMenuComponent } from './Website/Categories/categories-menu/categories-menu.component';
import { FooterComponent } from './Website/footer/footer.component';
import { BottomNavbarComponent } from './Website/Navbar/bottom-navbar/bottom-navbar.component';
import { TopNavbarComponent } from './Website/Navbar/top-navbar/top-navbar.component';
import { MatGridListModule } from '@angular/material/grid-list';
import { FlexLayoutModule } from '@angular/flex-layout';
import { ProductstatusComponent } from './Admin/productstatus/productstatus.component';
import { LocationStrategy, HashLocationStrategy, CommonModule } from '@angular/common';
import { DeliveryDetailsComponent } from './Admin/ordersdetails/delivery-details/delivery-details.component';
import { OrderDetailspageComponent } from './Admin/ordersdetails/order-detailspage/order-detailspage.component';
import { ContactInfoComponent } from './Admin/contact-info/contact-info.component';
import { CancelledOrdersComponent } from './Admin/ordersdetails/cancelled-orders/cancelled-orders.component';
import { OrderRefunddetailsComponent } from './Admin/ordersdetails/order-refunddetails/order-refunddetails.component';


@NgModule({
  declarations: [
    AppComponent,
    CustomersListComponent,
    ProductsComponent,
    ProductModalComponent,
    LoginComponent,
    NavbarComponent,
    SideNavComponent,
    ViewProductsComponent,
    CartComponent,
    MyaccountComponent,
    DeliveryaddressComponent,
    EditAddressComponent,
    EditAccountComponent,
    NamedialogComponent,
    PhonedialogComponent,
    EmaildialogComponent,
    CategoriesComponent,
    CategorydialogComponent,
    CheckoutComponent,
    ViewproductsbycategoriesComponent,
    ProfiledetailsComponent,
    ProductDetailsComponent,
    OrdersComponent,
    AdminnavbarComponent,
    OrdersdetailsComponent,
    AdminloginComponent,
    AdminDashboardComponent,
    CustomerserviceComponent,
    ViewOrdersComponent,
    UpdateorderstatusComponent,
    WarehouseDashboardComponent,
    WarehousenavbarComponent,
    WishlistComponent,
    ConfirmationDialogComponentComponent,
    ColorpickerComponent,
    BannerComponent,
    CategoriesMenuComponent,
    FooterComponent,
    BottomNavbarComponent,
    TopNavbarComponent,
    ProductstatusComponent,
    DeliveryDetailsComponent,
    OrderDetailspageComponent,
    ContactInfoComponent,
    CancelledOrdersComponent,
    OrderRefunddetailsComponent,
  
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatToolbarModule,
    HttpClientModule,
    FormsModule,
    MatTableModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatInputModule,
    MatCheckboxModule,
    MatRadioModule,
    MatSelectModule,
    MatPaginatorModule,
    ToastrModule.forRoot(),
    PaginatorModule,
    EditorModule,
    ButtonModule,
    DialogModule,
    MatDialogModule,
    MatIconModule,
    MatMenuModule,
    MatSnackBarModule,
    JwtModule,
    MatSidenavModule,
    MatListModule,
    MatBadgeModule,
    MatCardModule,
    CdkTreeModule,
    MatTreeModule,
    ColorPickerModule,
    MatGridListModule,
    FlexLayoutModule,
    CommonModule
  ],
  providers: [
    JwtHelperService,
    CookieService,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    },
    {
      provide: LocationStrategy,
      useClass: HashLocationStrategy
    },
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
