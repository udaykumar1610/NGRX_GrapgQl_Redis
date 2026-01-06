import { Injectable } from '@angular/core';
import { map, Observable, retry } from 'rxjs';
import { GqlProduct } from '../models/gqlProduct.model';
import { HttpClient } from '@angular/common/http';

interface GraphQLResponse<T> {
  data: T;
  errors?: any;
}

@Injectable({
  providedIn: 'root',
})
export class GqlProductService {
  private graphqlUrl = 'http://localhost:5000/graphql';

  constructor(private http:HttpClient) {}

  getAllProducts(): Observable<GqlProduct[]> {
    const query = `
    query{
      products{
          id
          productName
          price
          quantity
          manufacture
          rating
          description
          category
          inStock
      }
    }
    `;
    return this.http.post<GraphQLResponse<{products:GqlProduct[]}>>(this.graphqlUrl,{query})
      .pipe(map(res=>res.data.products));
  }


  getProducstById(id:number):Observable<GqlProduct>{
    const query=`
    query Product($productId:ID!){
     product(id:$productId){
         id
          productName
          price
          quantity
          manufacture
          rating
          description
          category
          inStock
      }   
    
      }`;
     const variables = { productId: id };
    return this.http.post<GraphQLResponse<{product:GqlProduct}>>(this.graphqlUrl,{query,variables})
      .pipe(map(res=>res.data.product));
  }

createProduct(input:GqlProduct):Observable<GqlProduct>{
  const mutation=`
  mutation CreateProduct($input:ProductInput!){
  createProduct(input:$input){
          id
          productName
          price
          quantity
          manufacture
          rating
          description
          category
          inStock
  }
  }
  `;
  const variables={input};
  return this.http.post<GraphQLResponse<{createProduct:GqlProduct}>>(this.graphqlUrl,{query:mutation,variables})
          .pipe(map(res=>res.data.createProduct));
}

updateProduct(id:number,input:GqlProduct):Observable<GqlProduct>{
   const { id: _, ...inputWithoutId } = input;
  // console.log('Updating product with id:', id, 'and input:', inputWithoutId);
  const mutation=`
  mutation updateProduct($id:ID!,$input:ProductInput!){
   updateProduct(id:$id,input:$input){
          id
          productName
          price
          quantity
          manufacture
          rating
          description
          category
          inStock
  
  }
  
  }
  `;
  const variables={ id:id,input:inputWithoutId};
  return this.http.post<GraphQLResponse<{updateProduct:GqlProduct}>>(this.graphqlUrl,{query:mutation,variables})
          .pipe(map(res=>res.data.updateProduct));

}






deleteProduct(id:number):Observable<boolean>{
  const mutation=`
  mutation DeleteProduct($id:ID!){
  deleteProduct(id:$id)
  }
  `
  const variables={id};
  return this.http.post<GraphQLResponse<{deleteProduct:boolean}>>(this.graphqlUrl,{query:mutation,variables})
          .pipe(map(res=>res.data.deleteProduct));
}


}
