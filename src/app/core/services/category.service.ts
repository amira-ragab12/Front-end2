import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';
import { HttpClient } from '@angular/common/http';
import { ICategoriesRes } from '../models/category.model';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {

  api =environment.apiURL+"categories";
  constructor(private http:HttpClient){}
  getCategories(){
    return this.http.get<ICategoriesRes>(this.api)
  }
}
