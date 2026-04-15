import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { OrderService } from 'src/app/Services/order.service';
export interface Shipment {
  orderId: number;
  fullName: string;
  dispatchDate: Date;
  postOfficeBranch: string;
  trackingNumber?: string;
  expectedDeliveryDate: Date;
  senderContact: string;
}

@Component({
  selector: 'app-delivery-details',
  templateUrl: './delivery-details.component.html',
  styleUrls: ['./delivery-details.component.css']
})
export class DeliveryDetailsComponent implements OnInit {
  shipmentForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private orderService: OrderService,
    public dialogRef: MatDialogRef<DeliveryDetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { orderId: string }
  ) {}

  

  ngOnInit(): void {
    this.shipmentForm = this.fb.group({
      orderId: [parseInt(this.data?.orderId) || 0, Validators.required],
      fullName: ['', Validators.required],
      dispatchDate: ['', Validators.required],
      postOfficeBranch: ['', Validators.required],
      trackingNumber: ['', Validators.required],
      expectedDeliveryDate: ['', Validators.required],
      senderContact: [
        '',
        [Validators.required, Validators.pattern(/^(\+91)?[0-9]\d{9}$/)]
      ]
    });
  }

  onSubmit(): void {
    if (this.shipmentForm.valid) {
      const shipmentDetails: Shipment = this.shipmentForm.value;
      console.log('Submitting:', shipmentDetails);

      this.orderService.addOrderdeliverydetails(shipmentDetails).subscribe({
        next: (res) => {
          console.log('Shipment saved successfully:', res);
          this.dialogRef.close(true); // Close dialog and notify success
        },
        error: (err) => {
          console.error('Error while saving shipment:', err);
          alert('Something went wrong while submitting shipment details.');
        }
      });
    } else {
      console.warn('Form is invalid');
      // Show errors for debugging
      Object.keys(this.shipmentForm.controls).forEach(key => {
        const control = this.shipmentForm.get(key);
        if (control && control.invalid) {
          console.error(`${key} Error:`, control.errors);
        }
      });
    }
  }
}