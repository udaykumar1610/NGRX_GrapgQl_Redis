import { createReducer, on } from "@ngrx/store";
import { GqlProduct } from "../../models/gqlProduct.model";
import * as GqlProductActions from "./gqlProduct.actions"; 


export interface GqlProductState{
    gqlProducts:GqlProduct[];
    loading:boolean;
    error:any;
}

export const initialGqlProductState:GqlProductState={
    gqlProducts:[],
    loading:false,
    error:null
}

export const gqlProductReducer=createReducer(
    initialGqlProductState,
    on(GqlProductActions.loadGqlProduct,(state)=>({...state,loading:true,error:null})),
    on(GqlProductActions.loadGqlProductSuccess,(state,{gqlProducts})=>({...state,gqlProducts,loading:false,error:null})),
    on(GqlProductActions.loadGqlProductFailure,(state,{error})=>({...state,loading:false,error:error})),

    on(GqlProductActions.createGqlProduct,(state)=>({...state,loading:true,error:null})),
    on(GqlProductActions.createGqlProductSuccess,(state,{gqlProduct})=>({...state,gqlProducts:[...state.gqlProducts,gqlProduct],loading:false,error:null})),
    on(GqlProductActions.createGqlProductFailure,(state,error)=>({...state,loading:false,error:error})),

    on(GqlProductActions.updateGqlProduct,(state)=>({...state,loading:true,error:null})),
    on(GqlProductActions.updateGqlProductSuccess,(state,{gqlProduct})=>({...state,gqlProducts:state.gqlProducts.map(p=>p.id===gqlProduct.id?gqlProduct:p),loading:false,error:null})),
    on(GqlProductActions.updateGqlProductFailure,(state,{error})=>({...state,loading:false,error:error})),


    on(GqlProductActions.deleteGqlProduct,(state)=>({...state,loading:true,error:null})),
    on(GqlProductActions.deleteGqlProductSuccess,(state,{id})=>({...state,gqlProducts:state.gqlProducts.filter(p=>p.id!==id),loading:false,error:null})),
    on(GqlProductActions.deleteGqlProductFailure,(state,{error})=>({...state,loading:false,error:error}))

);