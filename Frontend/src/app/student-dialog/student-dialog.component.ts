import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { Student } from '../models/student.model';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-student-dialog',
  imports: [MatDialogModule,ReactiveFormsModule,MatInputModule,MatFormFieldModule,MatButtonModule],
  templateUrl: './student-dialog.component.html',
  styleUrl: './student-dialog.component.css'
})
export class StudentDialogComponent {

  form!:FormGroup;
  mode!:'create'|'edit';

  constructor(private fb:FormBuilder,private ref:MatDialogRef<StudentDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data:{mode:'create' | 'edit',student?:Student} 
  ){
    this.mode=data.mode;
  }


  ngOnInit(): void {
    const s: Partial<Student> = this.data.student ?? {};
    this.form = this.fb.group({
      id: [s.id ?? null],
      name: [s.name ?? '', Validators.required],
      email:[s.email || '',[Validators.required,Validators.email]],
      phoneNumber:[s.phoneNumber|| '',Validators.required],
      address:[s.address ?? '',Validators.required],
      collegeName:[s.collegeName?? '',Validators.required],
      gender:[s.gender??'',Validators.required],
      branch:[s.branch?? '',Validators.required],
      degree:[s.degree??'',Validators.required],

    });
  }


  save(){

    if(this.form.invalid){
      return;
    }
    const value=this.form.value;
    this.ref.close({student:value})
  }

  close(){
    this.ref.close()
  }

}
