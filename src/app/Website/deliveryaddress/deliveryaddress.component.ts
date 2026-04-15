import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/Services/auth.service';
import { DeliveryaddressService } from 'src/app/Services/deliveryaddress.service';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';

@Component({
  selector: 'app-deliveryaddress',
  templateUrl: './deliveryaddress.component.html',
  styleUrls: ['./deliveryaddress.component.css']
})
export class DeliveryaddressComponent implements OnInit {
  addresses: any[] = [];
  showAddressForm: boolean = false;
  showEditForm: boolean = false;
  selectedMenuItem: any;
  selectedAddress: any;

  constructor(
    private authService: AuthService,
    private dialog: MatDialog,
    private deliveryaddressService: DeliveryaddressService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadAddresses();
  }

  loadAddresses() {
    const userId = this.authService.getUserId();
    if (userId) {
      this.deliveryaddressService.getDeliveryAddressByUserId(userId).subscribe(
        (data: any[]) => {
          console.log('Addresses fetched:', data);
          this.addresses = data.map(address => ({
            addId: address.addId,
            userId: address.userId,
            fullName: address.fullName,
            mobileNumber: address.mobileNumber,
            alternateMobileNumber: address.alternateMobileNumber,
            pinCode: address.pinCode,
            houseNo: address.houseNo,
            areaDetails: address.areaDetails,
            landmark: address.landmark,
            city: address.city,
            state: address.state,
            typeOfAddress: address.typeOfAddress,
            isActive: address.isActive,
            updateAt: address.updateAt
          }));
        },
        error => console.error('Error fetching delivery addresses', error)
      );
    } else {
      console.error('User is not authenticated');
    }
  }

  editAddress(addressId: number) {
    this.selectedAddress = this.addresses.find(address => address.addId === addressId);
    if (this.selectedAddress) {
      this.showEditForm = true;
      this.showAddressForm = false;
    } else {
      console.error('Address not found');
    }
  }

  deleteAddress(addressId: number) {
    console.log('Deleting address:', addressId);
    const isDelete = confirm('Are you sure you want to delete?');
    if (isDelete) {
    this.deliveryaddressService.deleteDeliveryAddress(addressId).subscribe(
      () => {
        console.log('Address deleted successfully');
        this.addresses = this.addresses.filter(address => address.addId !== addressId);
      },
      (error: any) => {
        console.error('Error deleting address:', error);
      }
    );
  }
  }

  showADDAddress() {
    this.showAddressForm = true;
    this.showEditForm = false;
    this.selectedAddress = null;
  }

  onAddressUpdated(address: any) {
    this.showAddressForm = false;
    this.showEditForm = false;
    this.loadAddresses();
  }
}