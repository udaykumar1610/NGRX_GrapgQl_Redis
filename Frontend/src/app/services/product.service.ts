import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private http:HttpClient) { }

  baseUrl:string='https://fakestoreapi.com/products';

  getProducts():Observable<Product[]>{
    return this.http.get<Product[]>(this.baseUrl);
  }
}
