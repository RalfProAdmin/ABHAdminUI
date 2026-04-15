import { Component } from '@angular/core';
import { NamedialogComponent } from '../namedialog/namedialog.component';
import { PhonedialogComponent } from '../phonedialog/phonedialog.component';
import { MatDialog } from '@angular/material/dialog';
import { EmaildialogComponent } from '../emaildialog/emaildialog.component';
import { UserService } from 'src/app/Services/user.service';
import { AuthService } from 'src/app/Services/auth.service';
import { User } from 'src/app/Admin/customers-list/user.model';

@Component({
  selector: 'app-edit-account',
  templateUrl: './edit-account.component.html',
  styleUrls: ['./edit-account.component.css']
})
export class EditAccountComponent {
  name: string = ''; 
  mobile: string = '';
  email: string = '';
  nameEditMode: boolean = false;
  mobileEditMode: boolean = false;
  emailEditMode: boolean = false;
  
  

  constructor(public dialog: MatDialog,private userService: UserService,
    private authService: AuthService
    ) { }

  ngOnInit(): void {
    this.getUserData();
  }

  getUserData() {
    const userId = this.authService.getUserId();
    if (userId) {
      this.userService.getUsers().subscribe((users: User[]) => {
        const currentUser = users.find(user => user.userId === userId);
        if (currentUser) {
          this.name = currentUser.firstName + ' ' + currentUser.lastName;
          this.mobile = currentUser.mobileNumber;
          this.email = currentUser.email;
        }
      });
    }
  }

  openDialog(inputType: string): void {
    const dialogRef = this.dialog.open(NamedialogComponent, {
      width: '550px',
      height: '180px',
      data: { inputType: inputType, firstName: this.extractFirstName(this.name), lastName: this.extractLastName(this.name) ,userId: this.authService.getUserId() }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getUserData();
      }
    });
  }
  
  // Helper function to extract first name
  private extractFirstName(name: string): string {
    return name.split(' ')[0];
  }
  
  // Helper function to extract last name
  private extractLastName(name: string): string {
    return name.split(' ')[1];
  }
  

  openDialog1(inputType: string): void {
    const dialogRef = this.dialog.open(PhonedialogComponent, {
      width: '550px',
      height: '180px',
      data: { inputType: inputType, value: this.mobile, userId: this.authService.getUserId() } // Pass userId here
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getUserData();
      }
    });
  }
  

 
  openDialog2(inputType: string): void {
    const dialogRef = this.dialog.open(EmaildialogComponent, {
      width: '550px',
      height: '180px',
      data: { inputType: inputType, value: this.email, userId: this.authService.getUserId() }
    });
  
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getUserData();
      }
    });
  }
  
 
  toggleEditMode(inputType: string) {
    switch (inputType) {
      case 'name':
        this.nameEditMode = !this.nameEditMode;
        
        if (this.nameEditMode) {
          //setTimeout(() => this.focusInput('nameInput'), 0); // Focus the input field after a short delay
        }
        break;
      case 'mobile':
        this.mobileEditMode = !this.mobileEditMode;
        if (this.mobileEditMode) {
          //setTimeout(() => this.focusInput('mobileInput'), 0); // Focus the input field after a short delay
        }
        break;
      case 'email':
        this.emailEditMode = !this.emailEditMode;
        if (this.emailEditMode) {
         // setTimeout(() => this.focusInput('emailInput'), 0); // Focus the input field after a short delay
        }
        break;
      default:
        break;
    }
  }
}