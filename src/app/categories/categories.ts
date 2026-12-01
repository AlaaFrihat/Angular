import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css'
})
export class Categories implements OnInit {
  isLoading: boolean = true;
  categories: string[] = [];
  selectedCategory: string = 'All Products';

  ngOnInit(): void {
    setTimeout(() => {
      this.categories = ['All Products', 'Electronics', 'Accessories'];
      this.isLoading = false;
    }, 1000);
  }

  selectCategory(cat: string): void {
    this.selectedCategory = cat;
  }
}