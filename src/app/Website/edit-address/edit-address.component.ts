import { Component, EventEmitter, Inject, Input, OnInit, Optional, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { DeliveryaddressService } from 'src/app/Services/deliveryaddress.service';
import { AuthService } from 'src/app/Services/auth.service';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-edit-address',
  templateUrl: './edit-address.component.html',
  styleUrls: ['./edit-address.component.css']
})
export class EditAddressComponent implements OnInit {
  addressForm!: FormGroup;
  showAddressForm = true;
  showEditaddressPage = false;
  @Input() data: any;
  @Output() addressUpdated: EventEmitter<any> = new EventEmitter<any>();
  @Output() cancelEdit: EventEmitter<void> = new EventEmitter<void>();
  showEditForm: any;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private deliveryService: DeliveryaddressService,
    @Optional() private dialogRef: MatDialogRef<EditAddressComponent>,
    @Optional() @Inject(MAT_DIALOG_DATA) public dialogData: any
  ) { }

  ngOnInit(): void {
    this.initForm();
    if (this.data) {
      this.addressForm.patchValue(this.data);
    }
  }

  initForm(): void {
    const userId = this.authService.getUserId();
    this.addressForm = this.fb.group({
      addId: [this.data ? this.data.addId : null],
      userId: [userId],
      fullName: [this.data ? this.data.fullName : '', Validators.required],
      mobileNumber: [this.data ? this.data.mobileNumber : '', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      alternateMobileNumber: [this.data ? this.data.alternateMobileNumber : '', [Validators.pattern(/^\d{10}$/)]],
      houseNo: [this.data ? this.data.houseNo : '', Validators.required],
      landmark: [this.data ? this.data.landmark : '', Validators.required],
      areaDetails: [this.data ? this.data.areaDetails : '', Validators.required],
      city: [this.data ? this.data.city : '', Validators.required],
      state: [this.data ? this.data.state : '', Validators.required],
      pinCode: [this.data ? this.data.pinCode : '', [Validators.required, Validators.pattern(/^\d{6}$/)]],
      typeOfAddress: [this.data ? this.data.typeOfAddress : '']
    });
  }

  onSubmit(): void {
    if (this.addressForm.valid) {
      const addressData = this.addressForm.value;
      if (addressData.addId) {
        this.deliveryService.updateDeliveryAddress(addressData.addId, addressData).subscribe(
          response => {
            this.addressUpdated.emit(response);
            this.resetForm();
          },
          error => {
            console.error('Error updating address:', error);
          }
        );
      } else {
        this.deliveryService.saveDeliveryAddress(addressData).subscribe(
          response => {
            this.addressUpdated.emit(response);
            this.resetForm();
          },
          error => {
            console.error('Error saving address:', error);
          }
        );
      }
    }
  }

  onCancel() {
    this.resetForm();
    this.cancelEdit.emit();
  }

  private resetForm() {
    this.addressForm.reset();
    this.addressUpdated.emit();
    this.showAddressForm = false;
  }
}