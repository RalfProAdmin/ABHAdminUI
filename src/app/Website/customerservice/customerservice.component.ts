import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { CustomerserviceService } from 'src/app/Services/customerservice.service';

@Component({
  selector: 'app-customerservice',
  templateUrl: './customerservice.component.html',
  styleUrls: ['./customerservice.component.css']
})
export class CustomerserviceComponent {
  contactUsData = {
    name: '',
    email: '',
    phone: '',
    query: '',
    message: ''
  };

  constructor(private customerService: CustomerserviceService) {}

  submitForm(form: NgForm) {
    if (form.valid) {
      this.customerService.saveContactUs(this.contactUsData).subscribe(
        response => {
          alert("Submitted Successfully!");
        },
        error => {
          alert("Submission failed!");
        }
      );
    } else {
      alert("Please fill all the required fields.");
    }
  }
}
