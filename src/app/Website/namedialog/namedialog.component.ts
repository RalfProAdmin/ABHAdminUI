import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { UserService } from 'src/app/Services/user.service';

@Component({
  selector: 'app-namedialog',
  templateUrl: './namedialog.component.html',
  styleUrls: ['./namedialog.component.css']
})
export class NamedialogComponent {
  firstName: string;
  lastName: string;
  constructor(
    public dialogRef: MatDialogRef<NamedialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private userService: UserService
  ) {
    this.firstName = data.firstName ;
    this.lastName = data.lastName;
  }

  updateName() {
    // Call the userService.updateName method to update the name
    this.userService.updateName(this.data.userId, this.firstName, this.lastName).subscribe(() => {
      console.log('Name updated successfully');
      this.dialogRef.close(true);
    }, error => {
      console.error('Error updating name:', error);
    });
  }

  closeForm(): void {
    // Add your logic to close the form here
    console.log('Close form clicked');
    this.dialogRef.close();
  }

  
}
