import { createSelector } from "@ngrx/store";
import { Appsate } from "../app.state";


export const selectCountState=(state:Appsate)=>state.counter;

export const selectCount=createSelector(
    selectCountState,
    state=>state.count
);