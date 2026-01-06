import { createReducer, on } from "@ngrx/store";
import { Employee } from "../../models/employee.model";
import * as EmployeeAction from './employee.action';

export interface EmployeeState{
    employees:Employee[],
    loading:boolean,
    error:string|null
}

export const initialEmployeeState:EmployeeState={
    employees:[],
    loading:false,
    error:''
}

export const employeeReducer=createReducer(
    initialEmployeeState,
    on(EmployeeAction.loadEmployee,(state)=>({...state,loading:true,error:null})),
    on(EmployeeAction.loadEmployeeSuccess,(state,{employees})=>({...state,employees,loading:false,error:null})),
    on(EmployeeAction.loadEmployeeFailure,(state,{error})=>({...state,loading:false,error:error})),

    on(EmployeeAction.createEmployee,(state)=>({...state,loading:true,error:null})),
    on(EmployeeAction.createEmployeeSuccess,(state,{employee})=>({...state,employees:[...state.employees,employee],loading:false,error:null})),
    on(EmployeeAction.createEmployeeFailure,(state,{error})=>({...state,loading:false,error:error})),


    on(EmployeeAction.updateEmployee,(state)=>({...state,loading:true,error:null})),
    on(EmployeeAction.updateEmployeeSuccess,(state,{employee})=>({...state,employees:state. employees.map(emp=>emp.id===employee.id?employee:emp),loading:false,error:null})),
    on(EmployeeAction.updateEmployeeFailure,(state,{error})=>({...state,loading:false,error:error})),

    on(EmployeeAction.deleteEmployee,(state)=>({...state,loading:true,error:null})),
    on(EmployeeAction.deleteEmployeeSuccess,(state,{id})=>({...state,employees:state.employees.filter(emp=>emp.id!==id),loading:false,error:null})),
    on(EmployeeAction.deleteEmployeeFailure,(state,{error})=>({...state,loading:false,error:error})),


    on(EmployeeAction.deleteAllEmployee,(state)=>({...state,loading:true,error:null})),
    on(EmployeeAction.deleteAllEmployeeSuccess,(state)=>({...state,employees:[],loading:false,error:null})),
    on(EmployeeAction.deleteAllEmployeeFailure,(state,{error})=>({...state,loading:false,error:error}))


)

