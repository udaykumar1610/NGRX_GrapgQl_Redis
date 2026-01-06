import { Component } from '@angular/core';
import { Employee } from '../models/employee.model';
import { Observable, Subscription } from 'rxjs';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Appsate } from '../states/app.state';
import { Store } from '@ngrx/store';
import { Actions, ofType } from '@ngrx/effects';
import { MatSnackBar } from '@angular/material/snack-bar';
import { selectAllEmployes, selectEmployeeLoading } from '../states/Employee/employee.selectors';
import * as EmployeeAction from '../states/Employee/employee.action'
import {  MatButtonModule } from "@angular/material/button";
import {  MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import {  MatTableModule } from "@angular/material/table";

@Component({
  selector: 'app-employees',
  imports: [MatButtonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, CommonModule, MatIconModule, MatProgressBarModule, MatTableModule],
  templateUrl: './employees.component.html',
  styleUrl: './employees.component.css'
})
export class EmployeesComponent {

  employees$!:Observable<Employee[]>;
  loading$!:Observable<boolean>;
  form!:FormGroup;
 editMode=false;

   private subs = new Subscription();
 constructor(private store:Store<Appsate>,private fb:FormBuilder,private actions$:Actions,private snack:MatSnackBar){}

 ngOnInit(){
  this.employees$=this.store.select(selectAllEmployes);
  this.loading$=this.store.select(selectEmployeeLoading);




  this.form=this.fb.group({
    id:[null],
    empName:['',Validators.required],
    designation:['',Validators.required],
    degree:['',Validators.required],
    gender:['',Validators.required],
    dob:['',Validators.required],
    office_name:['',Validators.required],
    address:['',Validators.required],
    number:['',Validators.required],
    
  })

  this.store.dispatch(EmployeeAction.loadEmployee());
 // dispatch initial load (ensure the action name matches your actions file)

    // success toasts
    const successSub = this.actions$
      .pipe(
        ofType(
          EmployeeAction.createEmployeeSuccess,
          EmployeeAction.updateEmployeeSuccess,
          EmployeeAction.deleteEmployeeSuccess,
          EmployeeAction.deleteAllEmployeeSuccess,
          EmployeeAction.loadEmployeeSuccess
        )
      )
      .subscribe((action) => {
        let msg = 'Success';
        if (action.type === EmployeeAction.createEmployeeSuccess.type) msg = 'Employee created';
        if (action.type === EmployeeAction.updateEmployeeSuccess.type) msg = 'Employee updated';
        if (action.type === EmployeeAction.deleteEmployeeSuccess.type) msg = 'Employee deleted';
        if (action.type === EmployeeAction.deleteAllEmployeeSuccess.type) msg = 'All employees deleted';
        if (action.type === EmployeeAction.loadEmployeeSuccess.type) msg = 'Employees loaded';

        this.snack.open(msg, 'Close', { duration: 3000 });
      });

    // error toasts
    const errorSub = this.actions$
      .pipe(
        ofType(
          EmployeeAction.loadEmployeeFailure,
          EmployeeAction.createEmployeeFailure,
          EmployeeAction.updateEmployeeFailure,
          EmployeeAction.deleteEmployeeFailure,
          EmployeeAction.deleteAllEmployee
        )
      )
      .subscribe((action: any) => {
        const error = action.error;
        const msg = error?.error?.message || error?.message || 'Something went wrong';
        this.snack.open(msg, 'Close', { duration: 4000 });
      });

    this.subs.add(successSub);
    this.subs.add(errorSub);
  }

 submit(){
  if(this.form.invalid) return;

  const value=this.form.value as Employee;

  if(this.editMode && value.id){
    this.store.dispatch(EmployeeAction.updateEmployee({id:value.id,employee:value}));
  }else{
    const payLoad:Employee={...value}
    delete (payLoad as any).id;
    this.store.dispatch(EmployeeAction.createEmployee({employee:payLoad}));
  }

  this.form.reset();
  this.editMode=false;

 }

 edit(employee:Employee){
  this.editMode=true;
  this.form.patchValue(employee);
 }

 cancelEdit(){
   this.form.reset();
  this.editMode=false;
 }

 delete(id:number){

  if(!id) return;
 if (confirm('Delete this employee?')) {
  this.store.dispatch(EmployeeAction.deleteEmployee({id}))
 }
}

deleteAll(){
   if (confirm('Delete this employee?')) {
    this.store.dispatch(EmployeeAction.deleteAllEmployee());
   }
}



}
