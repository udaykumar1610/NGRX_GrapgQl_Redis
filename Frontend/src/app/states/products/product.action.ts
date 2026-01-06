import { createAction, props } from "@ngrx/store";
import { Product } from "../../models/product.model";



export const loadProducts=createAction('[Products] Load Products');
export const loadProductsSuccess=createAction('[products] Load Products Success',props<{products:Product[]}>());
export const loadProductsFailure=createAction('[products] Load Products Failure',props<{error:string}>());

export const addToCart=createAction('[products] Add To Cart',props<{productId:number}>());
export const increaseQty=createAction('[products] Increase Qty',props<{productId:number}>());
export const decreaseQty=createAction('[products] Decrease Qty',props<{productId:number}>());
export const clearCart=createAction('[products] Clear Cart');