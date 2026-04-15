import { Component,Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { UserService } from 'src/app/Services/user.service';

@Component({
  selector: 'app-emaildialog',
  templateUrl: './emaildialog.component.html',
  styleUrls: ['./emaildialog.component.css']
})
export class EmaildialogComponent {
  email: string;

  constructor(
    public dialogRef: MatDialogRef<EmaildialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private userService: UserService
  ) {
    this.email = data.value;
  }

  updateEmail() {
    this.userService.updateUserEmail(this.data.userId, this.email).subscribe(() => {
      this.dialogRef.close(true);
    });
  }

  closeForm(): void {
    // Add your logic to close the form here
    console.log('Close form clicked');
    this.dialogRef.close();
  }

  
}

