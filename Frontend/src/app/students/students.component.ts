import { Component, ViewChild } from '@angular/core';
import { Student } from '../models/student.model';
import { Observable } from 'rxjs';
import { MatTable, MatTableModule } from '@angular/material/table';
import { Store } from '@ngrx/store';
import { Appsate } from '../states/app.state';
import { MatDialog } from '@angular/material/dialog';
import { selectAllStudents, selectStudentLoading, selectStudentsCount } from '../states/students/student.selector';
import * as StudentAction from '../states/students/student.action'
import { MatButton } from "@angular/material/button";
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import { MatIcon } from "@angular/material/icon";
import { StudentDialogComponent } from '../student-dialog/student-dialog.component';

@Component({
  selector: 'app-students',
  imports: [MatTableModule, MatButton, MatProgressSpinnerModule, CommonModule, MatIcon],
  templateUrl: './students.component.html',
  styleUrl: './students.component.css'
})
export class StudentsComponent {

  students$!:Observable<Student[]>;
  loading$!:Observable<boolean>;
  count$!:Observable<number>;
  displayColumns:string[]=['id','name','email','phoneNumber','collegeName','branch','gender','actions']

  @ViewChild(MatTable) tabel!: MatTable<any>;

  constructor(private store:Store<Appsate>,private dialog:MatDialog){}

  ngOnInit(){
    this.students$=this.store.select(selectAllStudents);
    this.loading$=this.store.select(selectStudentLoading);
    this.count$=this.store.select(selectStudentsCount);
    this.store.dispatch(StudentAction.loadStudents());
  }

  createStudent(){
    const ref=this.dialog.open(StudentDialogComponent,{width:'600px',data:{mode:'create'}});
    ref.afterClosed().subscribe(result=>{
      if(result?.student){
        this.store.dispatch(StudentAction.createStudent({student:result.student}));
      }
    })
  }
  updateStudent(student:Student){
    const ref=this.dialog.open(StudentDialogComponent,{width:'600px',data:{mode:'edit',student}});
    ref.afterClosed().subscribe(result=>{
      if(result?.student){
        this.store.dispatch(StudentAction.updateStudent({id:result.student.id,student:result.student}));
      }
    })
  }
  deleteStudent(id:number){
    if(confirm('Delete the student?')){
      this.store.dispatch(StudentAction.deleteStudent({id}));
    }
  }
  deleteAllStudent(){
    if(confirm('Delete all student')){
      this.store.dispatch(StudentAction.deleteAllStudents());
    }
  }





}
