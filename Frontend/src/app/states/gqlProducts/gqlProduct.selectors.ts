import { createFeature, createFeatureSelector, createSelector } from "@ngrx/store";
import { GqlProductState } from "./gqlProduct.reducer";


export const selectGqlProductState=createFeatureSelector<GqlProductState>('gqlProducts');


export const selectAllGqlProducts=createSelector(selectGqlProductState,state=>state.gqlProducts);

export const selectGqlProductLoading=createSelector(selectGqlProductState,state=>state.loading);

export const selectGqlProductError=createSelector(selectGqlProductState,state=>state.error);