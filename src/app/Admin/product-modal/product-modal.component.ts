import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { NgForm } from '@angular/forms';
import { ProductObject } from '../product-list/product.model';
import { CategoriesService } from 'src/app/Services/categories.service';

@Component({
  selector: 'app-product-modal',
  templateUrl: './product-modal.component.html',
  styleUrls: ['./product-modal.component.css']
})
export class ProductModalComponent implements OnInit {
  isApiCallInProgress: boolean = false;
  flattenedCategories: any[] = [];

  constructor(
    public dialogRef: MatDialogRef<ProductModalComponent>,
    @Inject(MAT_DIALOG_DATA) public productObj: ProductObject,
    private categoriesService: CategoriesService
  ) { }

  ngOnInit(): void {
    this.getCategories();
  }

  getCategories(): void {
    this.categoriesService.getCategories().subscribe(categories => {

      this.flattenedCategories = this.flattenCategories(categories);


      if (this.productObj.categoryId) {

      }
    });
  }

  flattenCategories(categories: any[], parentName: string = '', level: number = 0): any[] {
    let result: any[] = [];
    categories.forEach(cat => {
      result.push({
        categoryId: cat.categoryId, // Ensure you have this field
        categoryName: cat.categoryName,
        displayName: `${'----'.repeat(level)} ${cat.categoryName}`
      });
      if (cat.subCategories && cat.subCategories.length > 0) {
        result = result.concat(this.flattenCategories(cat.subCategories, cat.categoryName, level + 1));
      }
    });
    return result;
  }


  onNoClick(): void {
    this.dialogRef.close();
  }

  onSave(form: NgForm): void {
    if (form.valid) {
      console.log('Category ID in product object:', this.productObj.categoryId);  // Debugging statement
      this.dialogRef.close(this.productObj);
    }
  }
  

  onUpdate(form: NgForm): void {
    if (form.valid) {
      console.log('Form values:', form.value);
      console.log('Product Object before updating:', this.productObj);
      this.productObj.categoryId = form.value.category;
      console.log('Product Object after updating:', this.productObj);
      this.dialogRef.close(this.productObj);
    }
  }
}
