import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IProductRes, IProductsRes } from '../models/product.model';
import { Observable } from 'rxjs';
import { environment } from '../../../environment/environment';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private _http:HttpClient){}
  apiURL = environment.apiURL +'products';
  getProduct(){
    return this._http.get<IProductsRes>(this.apiURL);
  }
  getProductDetails(slug:string){
    return this._http.get<IProductRes>(this.apiURL + '/' + slug)
  }
  getRelatedProducts(slug:string){
    return this._http.get<IProductsRes>(this.apiURL + '/related/' +slug)
  }

  private baseUrl = 'http://localhost:5500/api';


  getProducts(category?: string, sub?: string): Observable<any[]> {
    let url = `${this.baseUrl}/products`;
    const params: any = {};
    if (category) params.category = category;
    if (sub) params.sub = sub;


    return this._http.get<any[]>(url, { params });
  }
  getCategories(): Observable<any[]> {
    return this._http.get<any[]>(`${this.baseUrl}/categories`);
  }
}
