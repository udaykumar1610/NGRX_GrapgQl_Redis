import { createFeatureSelector, createSelector } from "@ngrx/store";
import { EmployeeState } from "./employee.reducer";


export const selectEmployeeState=createFeatureSelector<EmployeeState>('employees');

export const selectAllEmployes=createSelector(selectEmployeeState,(s)=>s.employees);
export const selectEmployeeLoading=createSelector(selectEmployeeState,(s)=>s.loading);
export const selectEmployeeFailure=createSelector(selectEmployeeState,s=>s.error);
export const selectEmployeesCount=createSelector(selectAllEmployes,s=>s.length);