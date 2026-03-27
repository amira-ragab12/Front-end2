import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';
import { ISubcategoriesRes } from '../models/subcategories.model';

@Injectable({
  providedIn: 'root',
})
export class Subcategories {
  constructor(private http:HttpClient ){}
  api = environment.apiURL+"subcategories"
  getSubcategories(){
    return this.http.get<ISubcategoriesRes>(this.api)
  }
}
