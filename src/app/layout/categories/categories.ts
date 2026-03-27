// import { Component, OnInit } from '@angular/core';
// import { HttpClient } from '@angular/common/http';

// @Component({
//   selector: 'app-categories',
//   templateUrl: './categories.html',
//   styleUrls: ['./categories.css']
// })
// export class Categories implements OnInit {
//   categories: any[] = [];

//   constructor(private http: HttpClient) {}

//   ngOnInit(): void {
//     this.loadCategories();
//   }

//   loadCategories() {
//     this.http.get<any[]>('http://localhost:5500/api/categories') // رابط الـ API عندك
//       .subscribe(res => this.categories = res);
//   }
// }


import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CategoryService } from '../../core/services/category.service';
import { ICategory } from '../../core/models/category.model';
import { CommonModule } from '@angular/common';
import { ISubcategoriesRes, ISubcategory } from '../../core/models/subcategories.model';
import { Subcategories } from '../../core/services/subcategories';


@Component({

  imports:[CommonModule],
  selector: 'app-categories',
  templateUrl: './categories.html',
  styleUrls: ['./categories.css']
})
export class CategoriesComponent implements OnInit{

  constructor(private categoryService:CategoryService, private cdr:ChangeDetectorRef , private subcategoriesServices:Subcategories) {}
  categories:ICategory[] =[]
  subcategories:ISubcategory[]=[]
  ngOnInit(): void {

    this.categoryService.getCategories().subscribe((res)=>{

      this.categories = res.data
      this.cdr.detectChanges()

      this.subcategoriesServices.getSubcategories().subscribe((res)=>{
        this.subcategories = res.data
        this.cdr.detectChanges()
      })
    })

  }


}
