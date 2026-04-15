import { Component, OnInit } from '@angular/core';
import { CategoriesService } from 'src/app/Services/categories.service';

@Component({
  selector: 'app-categories-menu',
  templateUrl: './categories-menu.component.html',
  styleUrls: ['./categories-menu.component.css']
})
export class CategoriesMenuComponent implements OnInit {
  categories: any[] = [];

  constructor(private categoriesService: CategoriesService) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories() {
    this.categoriesService.getCategories().subscribe(
      (data: any[]) => {
        this.categories = data.sort((a, b) => a.priority - b.priority);
      },
      error => {
        console.error('Failed to load categories', error);
      }
    );
  }

  getRouterLink(categoryName: string): string {
    return categoryName.toLowerCase().replace(/ & | /g, '-');
  }
}