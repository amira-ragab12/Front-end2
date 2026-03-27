import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../core/services/product-service';
import { IProduct } from '../../core/models/product.model';
import { environment } from '../../../environment/environment';
import { CartService } from '../../core/services/cart.serviece';
import { ICartItem } from '../../core/models/cart.model';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit, OnDestroy {
  subscriptions: any;
  addToCart(){
    const item: ICartItem = {
      product: this.myProduct._id,
      name: this.myProduct.name,
      quantity: 1,
      price: this.myProduct.price,
      image: this.myProduct.imgURL,
    };
    this._cartService.addToCart(item).subscribe();
  }
  constructor(
    private _cartService: CartService,
    private _activatedRoute: ActivatedRoute,
    private _productService: ProductService,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }
  myProduct !: IProduct;
  slug = '';
  staticLink = environment.staticFileURL;
  products!: IProduct[];
  ngOnInit(): void {

    this._activatedRoute.paramMap.subscribe(paramMap => {
      this.slug = paramMap.get('slug')!

      // this.slug = mySlug;

      this._productService
        .getProductDetails(this.slug).subscribe(res => {
          this.myProduct = res.data;
          this._productService.getRelatedProducts(this.slug).subscribe(productsRes => {
            this.products = productsRes.data;
            this._cdr.detectChanges();
          })

        });
    })

  }
}
