import { Component , Inject} from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { UserService } from 'src/app/Services/user.service';

@Component({
  selector: 'app-phonedialog',
  templateUrl: './phonedialog.component.html',
  styleUrls: ['./phonedialog.component.css']
})
export class PhonedialogComponent {
  mobileNumber: string;

  constructor(
    public dialogRef: MatDialogRef<PhonedialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private userService: UserService
  ) {
    this.mobileNumber = data.value;
  }

  updatePhoneNumber() {
    this.userService.updateUserPhoneNumber(this.data.userId, this.mobileNumber).subscribe(() => {
      console.log('Phone number updated successfully');
      this.dialogRef.close(true);
    }, error => {
      console.error('Error updating phone number:', error);
    });
  }

  closeForm(): void {
    // Add your logic to close the form here
    console.log('Close form clicked');
    this.dialogRef.close();
  }
}

