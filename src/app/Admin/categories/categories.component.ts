import { Component, AfterViewInit, ViewChild, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { CategoriesService } from 'src/app/Services/categories.service';
import { MatPaginator } from '@angular/material/paginator';
import { CategorydialogComponent } from '../categorydialog/categorydialog.component';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.css']
})
export class CategoriesComponent implements OnInit, AfterViewInit {

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  dataSource: MatTableDataSource<any> = new MatTableDataSource<any>();
  displayedColumns: string[] = ['categoryId', 'categoryName', 'subCategory1'];

  constructor(public dialog: MatDialog, private categoriesService: CategoriesService) {}

  ngOnInit(): void {
    this.getCategories();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  getCategories(): void {
    this.categoriesService.getCategories().subscribe(categories => {
      this.dataSource.data = categories;
    });
  }

  openDialog(): void {
    const dialogRef = this.dialog.open(CategorydialogComponent, { width: '500px', data: {} });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getCategories();
      }
    });
  }

  openSubCategoryDialog(parentCategory: any): void {
    const dialogRef = this.dialog.open(CategorydialogComponent, {
      width: '500px',
      data: { parentCategoryId: parentCategory.categoryId }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getCategories();
      }
    });
  }

  openEditDialog(category: any): void {
    const dialogRef = this.dialog.open(CategorydialogComponent, {
      width: '500px',
      data: category
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getCategories();
        this.dataSource.data = [...this.dataSource.data];
      }
    });
  }
}
