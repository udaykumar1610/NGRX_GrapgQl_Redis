import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';
import { Store } from '@ngrx/store';
import { Appsate } from '../states/app.state';
import { selectAllProducts, selectCartCount, selectCartProducts, selectCartTotal, selectProductsError, selectProductsLoading } from '../states/products/product.selector';
import { addToCart, clearCart, decreaseQty, increaseQty, loadProducts } from '../states/products/product.action';
import { AsyncPipe, CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-products',
  imports: [AsyncPipe,CommonModule,MatCardModule,MatIconModule,MatButtonModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {

  products$!:Observable<Product[]>;
  loading$!:Observable<Boolean>;
  error$!:Observable<string|null> ;

    cartItems$!:Observable<Product[]>
    cartCount$!:Observable<number>
    cartTotal$!:Observable<number>


  constructor(private store:Store<Appsate>){}



  ngOnInit(): void {
    this.products$=this.store.select(selectAllProducts);
    this.loading$=this.store.select(selectProductsLoading);
    this.error$=this.store.select(selectProductsError); 

     this. cartItems$=this.store.select(selectCartProducts);
    this.cartCount$=this.store.select(selectCartCount);
   this. cartTotal$=this.store.select(selectCartTotal);


    this.store.dispatch(loadProducts());
    console.log("pd",this.products$);

  //   this.products$.subscribe(products => {
  //   console.log('Product details:', products);
  // });
  }


  onClearCart(){
    this.store.dispatch(clearCart())
  }

  
  addTocart(productId:number){
  this.store.dispatch(addToCart({productId:productId}));
  }

  incrementQuantity(id:number){
    this.store.dispatch(increaseQty({productId:id}));
  }

  decrementQuantity(id:number){
    this.store.dispatch(decreaseQty({productId:id}));
  }
  

}
