import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { CategoriesService } from 'src/app/Services/categories.service';
import { MatSnackBar } from '@angular/material/snack-bar'; // Import MatSnackBar
import { ConfirmationDialogComponentComponent } from '../confirmation-dialog.component/confirmation-dialog.component.component';// Import confirmation dialog

@Component({
  selector: 'app-categorydialog',
  templateUrl: './categorydialog.component.html',
  styleUrls: ['./categorydialog.component.css']
})
export class CategorydialogComponent implements OnInit {
  categoryForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private categoriesService: CategoriesService,
    public dialogRef: MatDialogRef<CategorydialogComponent>,
    private snackBar: MatSnackBar, // MatSnackBar for alerts
    private dialog: MatDialog, // MatDialog for confirmation dialog
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    this.categoryForm = this.fb.group({
      categoryName: ['', Validators.required],
      parentCategoryId: [this.data?.parentCategoryId || null]
    });

    // Prepopulate form if editing
    if (this.data?.categoryId) {
      this.categoryForm.patchValue({
        categoryName: this.data.categoryName,
        parentCategoryId: this.data.parentCategoryId
      });
    }
  }

  // Submit form - Add or Edit category
  onSubmit(): void {
    if (this.categoryForm.valid) {
      const formData = this.categoryForm.value;

      // Confirm before updating
      if (this.data?.categoryId) {
        this.openConfirmationDialog('Update Category', 'Are you sure you want to update this category?').afterClosed().subscribe(result => {
          if (result) {
            this.categoriesService.updateCategory(this.data.categoryId, formData).subscribe(response => {
              this.snackBar.open('Category updated successfully!', 'Close', { duration: 3000 });
              this.dialogRef.close(true); // Close dialog after successful edit
            });
          }
        });
      } else {
        // Add new category
        this.categoriesService.createCategory(formData).subscribe(response => {
          this.snackBar.open('Category created successfully!', 'Close', { duration: 3000 });
          this.dialogRef.close(true); // Close dialog after successful add
        });
      }
    }
  }

  // Handle Delete operation with confirmation
  onDelete(): void {
    if (this.data?.categoryId) {
      this.openConfirmationDialog('Delete Category', 'Are you sure you want to delete this category?').afterClosed().subscribe(result => {
        if (result) {
          this.categoriesService.deleteCategory(this.data.categoryId).subscribe(response => {
            this.snackBar.open('Category deleted successfully!', 'Close', { duration: 3000 });
            this.dialogRef.close(true); // Close dialog after successful delete
          });
        }
      });
    }
  }

  // Open confirmation dialog
  openConfirmationDialog(title: string, message: string) {
    return this.dialog.open(ConfirmationDialogComponentComponent, {
      width: '500px',
      height:'225px',
      data: { title, message }
    });
  }

  // Close dialog without saving
  onCancel(): void {
    this.dialogRef.close();
  }
}
