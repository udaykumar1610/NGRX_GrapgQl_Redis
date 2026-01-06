import { createReducer, on } from "@ngrx/store";
import { decrement, increment, reset } from "./counter.action";
import { count } from "rxjs";

export interface counterState{
    count:number
}



export const initialCountState:counterState={
    count:0
};

export const counterReducer=createReducer(
    initialCountState,
    on(increment,(state)=>({...state,count:state.count+1})),
    on(decrement,state=>({...state,count:state.count-1})),
    on(reset,(state)=>({...state,count:0}))

)
    