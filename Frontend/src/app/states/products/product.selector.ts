import { createFeatureSelector, createSelector } from "@ngrx/store";
import { productState } from "./product.reducer";
import { Product } from "../../models/product.model";


export const getProductsState=createFeatureSelector<productState>('products');


export const selectAllProducts=createSelector(
    getProductsState,
    state=>state.products
);

export const selectProductsLoading=createSelector(
    getProductsState,
    state=>state.loading
);


export const selectProductsError=createSelector(
    getProductsState,
    state=>state.error
);

export const selectCartProducts=createSelector(
    selectAllProducts,
    products=>products.filter(p=>(p.quantity??0) >0)
);


export const selectCartCount=createSelector(
    selectCartProducts,
    products=>products.reduce((sum,p)=>sum+(p.quantity??0),0)
);

export const selectCartTotal=createSelector(
    selectCartProducts,
    products=>products.reduce((sum,p)=>sum+(p.quantity??0)*p.price,0)
);

