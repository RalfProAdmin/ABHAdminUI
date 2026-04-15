import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ContactInfoService } from 'src/app/Services/contact-info.service';
import { MatSnackBar } from '@angular/material/snack-bar'; // Optional
@Component({
  selector: 'app-contact-info',
  templateUrl: './contact-info.component.html',
  styleUrls: ['./contact-info.component.css']
})
export class ContactInfoComponent implements OnInit {
  contactForm!: FormGroup;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private contactService: ContactInfoService,
    private snackBar: MatSnackBar // Optional
  ) {}

  ngOnInit(): void {
    this.contactForm = this.fb.group({
      enquiryMessage: ['', Validators.required],
      emails: this.fb.array([], Validators.required),
      mobileNumbers: this.fb.array([], Validators.required)
    });

    this.loadData();
  }

  // FormArray Getters
  get emails(): FormArray {
    return this.contactForm.get('emails') as FormArray;
  }

  get mobileNumbers(): FormArray {
    return this.contactForm.get('mobileNumbers') as FormArray;
  }

  getEmailControl(index: number): FormControl {
    return this.emails.at(index) as FormControl;
  }

  getMobileControl(index: number): FormControl {
    return this.mobileNumbers.at(index) as FormControl;
  }

  addEmail(value = '') {
    this.emails.push(this.fb.control(value, [Validators.required, Validators.email]));
  }

  addMobile(value = '') {
    this.mobileNumbers.push(this.fb.control(value, Validators.required));
  }

  removeEmail(index: number) {
    if (this.emails.length > 1) this.emails.removeAt(index);
  }

  removeMobile(index: number) {
    if (this.mobileNumbers.length > 1) this.mobileNumbers.removeAt(index);
  }

  loadData() {
    this.contactService.getContactInfo().subscribe(data => {
      this.contactForm.patchValue({ enquiryMessage: data.enquiryMessage });

      // Clear existing form arrays
      this.emails.clear();
      this.mobileNumbers.clear();

      // Add loaded values
      data.emails.forEach(email => this.addEmail(email));
      data.mobileNumbers.forEach(mobile => this.addMobile(mobile));
    });
  }

  save() {
    if (this.contactForm.invalid) return;

    this.isLoading = true;

    this.contactService.updateContactInfo(this.contactForm.value).subscribe({
      next: () => {
        this.isLoading = false;
        this.snackBar.open('Contact info saved successfully!', 'Close', {
          duration: 3000,
          horizontalPosition: 'right',
          verticalPosition: 'top',
          panelClass: ['snackbar-success']
        });
      },
      error: () => {
        this.isLoading = false;
        this.snackBar.open('Something went wrong!', 'Close', {
          duration: 3000,
          horizontalPosition: 'right',
          verticalPosition: 'top',
          panelClass: ['snackbar-error']
        });
      }
    });
  }
}
