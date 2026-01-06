import { createAction, props } from "@ngrx/store";
import { GqlProduct } from "../../models/gqlProduct.model";



export const loadGqlProduct=createAction('[GqlProduct] Load all Gql Products');
export const loadGqlProductSuccess=createAction('[GqlProduct] Load all Gql Products Success',props<{gqlProducts:GqlProduct[]}>());
export const loadGqlProductFailure=createAction('[GqlProduct] Load all Gql Products Failure',props<{error:string}>());


export const createGqlProduct=createAction('[GqlProduct] create ',props<{gqlProduct:GqlProduct}>());
export const createGqlProductSuccess=createAction('[GqlProduct] create Success',props<{gqlProduct:GqlProduct}>());
export const createGqlProductFailure=createAction('[GqlProduct] create Failure',props<{error:any}>());


export const updateGqlProduct=createAction('[GqlProduct] Update',props<{id:number,gqlProduct:GqlProduct}>());
export const updateGqlProductSuccess=createAction('[GqlProduct] Update Success',props<{gqlProduct:GqlProduct}>());
export const updateGqlProductFailure=createAction('[GqlProduct] Update Failure',props<{error:any}>());


export const deleteGqlProduct=createAction('[GqlProduct] Delete',props<{id:number}>());
export const deleteGqlProductSuccess=createAction('[gqlProduct] Delete Success',props<{id:number}>());
export const deleteGqlProductFailure=createAction('[gqlProduct] Delete Failure',props<{error:any}>());