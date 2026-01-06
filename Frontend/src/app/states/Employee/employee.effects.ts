import {  inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { EmployeeService } from "../../services/employee.service";
import  * as EmployeeAction from './employee.action';
import { catchError, map, mergeMap, of } from "rxjs";



@Injectable()

export class EmployeeEffects{
    // constructor(private actions$:Actions,private employeeService:EmployeeService){}

        private action$=inject(Actions);
        private employeeService=inject(EmployeeService);
        private actions$ = inject(Actions);


        load$=createEffect(()=>
            this.action$.pipe(
                ofType(EmployeeAction.loadEmployee),
                mergeMap(()=>
                this.employeeService.getllEmployee().pipe(
                    map(res=>EmployeeAction.loadEmployeeSuccess({employees:res?.data ?? []})),
                    catchError(error=>of(EmployeeAction.loadEmployeeFailure({error})))
                ))

            )
        );

        create$=createEffect(()=>
        this.action$.pipe(
            ofType(EmployeeAction.createEmployee),
            mergeMap(({employee})=>
            this.employeeService.createEmployee(employee).pipe(
               map(res => {
            const created = res?.data;
            return EmployeeAction.createEmployeeSuccess({ employee: created });
          }),
                catchError(error=>of(EmployeeAction.createEmployeeFailure({error})))
            ))
        ));

         reloadAfterCreate$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EmployeeAction.createEmployeeSuccess),
      map(() => EmployeeAction.loadEmployee())
    )
  );

        update$=createEffect(()=>
        this.action$.pipe(
            ofType(EmployeeAction.updateEmployee),
            mergeMap(({id,employee})=>
            this.employeeService.updateEmployee(id,employee).pipe(
                map(res=>EmployeeAction.updateEmployeeSuccess({employee:res.data})),
                catchError(error=>of(EmployeeAction.updateEmployeeFailure({error})))
            ))
        ));

        delete$=createEffect(()=>
        this.action$.pipe(
            ofType(EmployeeAction.deleteEmployee),
            mergeMap(({id})=>
            this.employeeService.deleteEmployee(id).pipe(
                map(()=>EmployeeAction.deleteEmployeeSuccess({id})),
                catchError(error=>of(EmployeeAction.deleteEmployeeFailure({error})))
            ))
        ));

        deleteAll$=createEffect(()=>
        this.action$.pipe(
            ofType(EmployeeAction.deleteAllEmployee),
            mergeMap(()=>
            this.employeeService.deleteAllEmployee().pipe(
                map(()=>EmployeeAction.deleteAllEmployeeSuccess()),
                catchError(error=>of(EmployeeAction.deleteAllEmployeeFailure({error})))
            ))
        ))


}