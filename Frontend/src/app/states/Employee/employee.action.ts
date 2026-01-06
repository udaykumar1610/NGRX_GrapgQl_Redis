import { createAction, props } from "@ngrx/store";
import { Employee } from "../../models/employee.model";


export const loadEmployee=createAction('[Employee] Load All');
export const loadEmployeeSuccess=createAction('[Employee] Load  Success',props<{employees:Employee[]}>());
export const loadEmployeeFailure=createAction('[Employee] Load Failure',props<{error:any}>());

export const createEmployee=createAction('[Employee] Create ',props<{employee:Employee}>());
export const createEmployeeSuccess=createAction('[Employee] create success',props<{employee:Employee}>());
export const createEmployeeFailure=createAction('[Employee] create Failure',props<{error:any}>());


export const updateEmployee=createAction('[Employee] update',props<{id:number,employee:Employee}>());
export const updateEmployeeSuccess=createAction('[Employee] updaet success',props<{employee:Employee}>());
export const updateEmployeeFailure=createAction('[Employee] update Failure',props<{error:any}>());

export const deleteEmployee=createAction('[Employee] delete',props<{id:number}>());
export const deleteEmployeeSuccess=createAction('[Employee] delete success',props<{id:number}>());
export const deleteEmployeeFailure=createAction('[Employee] delete Failure',props<{error:any}>());

export const deleteAllEmployee=createAction('[Employee] Delete All');
export const deleteAllEmployeeSuccess=createAction('[Employee] Delete All success');
export const deleteAllEmployeeFailure=createAction('[Employee] Delete All failure',props<{error:any}>());

