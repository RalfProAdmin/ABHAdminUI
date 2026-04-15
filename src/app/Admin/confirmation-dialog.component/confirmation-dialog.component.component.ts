import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-confirmation-dialog.component',
  templateUrl: './confirmation-dialog.component.component.html',
  styleUrls: ['./confirmation-dialog.component.component.css']
})
export class ConfirmationDialogComponentComponent {

  title!: string;
  message!: string;
  constructor(
    public dialogRef: MatDialogRef<ConfirmationDialogComponentComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { title: string; message: string }
  ) {
    // Initialize the properties with the data passed from the dialog opener
    this.title = data.title;
    this.message = data.message;
  }

  onConfirm(): void {
    this.dialogRef.close(true); // User confirmed
  }

  onCancel(): void {
    this.dialogRef.close(false); // User canceled
  }

}
