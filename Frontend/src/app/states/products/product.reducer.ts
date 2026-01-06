import { createReducer, on } from "@ngrx/store";
import { Product } from "../../models/product.model";
import { addToCart, clearCart, decreaseQty, increaseQty, loadProducts, loadProductsFailure, loadProductsSuccess } from "./product.action";


export interface productState{
    products:Product[],
    loading:boolean,
    error:string | null,
}

export const initialProductState:productState={
    products:[],
    loading:false,
    error : null,
    
}

const withQty0=(p:Product):Product=>({...p,quantity:p.quantity??0});

export const productReducer=createReducer(
    initialProductState,
    on(loadProducts,(state)=>({...state,loading:true,error:null})),
    on(loadProductsSuccess,(state,{products})=>({...state,products,loading:false,error:null})),
  
  on(loadProductsFailure, (state, { error }) => ({ ...state, loading: false, error })),
    on(addToCart,(state,{productId})=>({
        ...state,products:state.products.map(p=>p.id===productId?{...p,quantity:(p.quantity??0)+1}:p),

    })),
    on(increaseQty,(state,{productId})=>({
        ...state,products:state.products.map(p=>p.id===productId?{...p,quantity:(p.quantity??0)+1}:p)
    })),
    on(decreaseQty,(state,{productId})=>({
        ...state,products:state.products.map(p=>p.id===productId?{...p,quantity:(p.quantity??0)-1}:p   )}),
  ),
  on(clearCart,(state)=>({...state,products:state.products.map(p=>({...p,quantity:0}))}))


)