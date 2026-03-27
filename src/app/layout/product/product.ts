import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { IProduct } from '../../core/models/product.model';
import { ProductService } from '../../core/services/product-service';
import { CommonModule } from '@angular/common';
import { environment } from '../../../environment/environment';
import { RouterLink } from '@angular/router';


@Component({
  imports: [CommonModule , RouterLink],
  selector: 'app-product',
  templateUrl: './product.html',
  styleUrls: ['./product.css']
})
export class ProductComponent implements OnInit {

  category: string | null = null;
  subCategory: string | null = null;
  products: IProduct[] = [];
  constructor(private productServices:ProductService ,private cdr:ChangeDetectorRef) {}


  ngOnInit(): void {
    this.productServices.getProduct().subscribe(( res) =>{
      this.products = res.data
      this.cdr.detectChanges()
    })

  }

  fileLink =environment.staticFileURL

}
