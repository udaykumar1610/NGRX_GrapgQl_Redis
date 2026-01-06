import { createAction, props } from "@ngrx/store";
import { Student } from "../../models/student.model";


export const loadStudents=createAction('[Students] Load All Students');
export const loadStudentsSuccess=createAction('[Students] Load  success',props<{students:Student[]}>());
export const loadstudentFailure=createAction('[students] Load Failure',props<{error:any}> ());

export const createStudent=createAction('[Students] create Student',props<{student:Student}>());
export const createStudentSuccess=createAction('[Students] create Success',props<{student:Student}>());
export const createStudentFailure=createAction('[Students] create Failure',props<{error:any}>());

export const updateStudent=createAction('[Students] Update Student',props<{id:number,student:Student}>());
export const updateStudentSuccess=createAction('[Students] Update Success',props<{student:Student}>());
export const updateStudentFailure=createAction('[Students] Update Failure',props<{error:any}>());

export const deleteStudent=createAction('[Students] Delete Student',props<{id:number}>());
export const deleteStudentSuccess=createAction('[Students] Delete Success',props<{id:number}>());
export const deleteStudentFailure=createAction('[Students] Delete Failure',props<{error:any}>());

export const deleteAllStudents=createAction('[Students] Delete All Students');
export const deleteAllStudentsSuccess=createAction('[Students] Delete All Success');
export const deleteAllStudentsFailure=createAction('[Students] Delete All Failure',props<{error:any}>());

