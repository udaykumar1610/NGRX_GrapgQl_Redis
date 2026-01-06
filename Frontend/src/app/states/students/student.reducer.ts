import { createReducer, on } from "@ngrx/store";
import { Student } from "../../models/student.model";
import * as StudentActions from "./student.action";


export interface StudentState{
    students:Student[];
    loading:boolean;
    error:string|null;

}

export const initialStudentState:StudentState={
    students:[],
    loading:false,
    error:null
}


export const studentReducer=createReducer(
    initialStudentState,
    on(StudentActions.loadStudents,(state)=>({...state,loading:true,error:null})),
    on(StudentActions.loadStudentsSuccess,(state,{students})=>({...state,students:students,loading:false,error:null})),
    on(StudentActions.loadstudentFailure,(state,{error})=>({...state,loading:false,error})),

    on(StudentActions.createStudent,(state)=>({...state,loading:true,error:null})),
    on(StudentActions.createStudentSuccess,(state,{student})=>({...state,students:[...state.students,student],loading:false,error:null})),
    on(StudentActions.createStudentFailure,(state,{error})=>({...state,loading:false,error})),

    on(StudentActions.updateStudent,(state)=>({...state,loading:true,error:null})),
    on(StudentActions.updateStudentSuccess,(state,{student})=>({...state,students:state.students.map(s=>s.id===student.id?student:s),loading:false,error:null})),
    on(StudentActions.updateStudentFailure,(state,{error})=>({...state,loading:false,error})),

    on(StudentActions.deleteStudent,(state)=>({...state,loading:true,error:null})),
    on(StudentActions.deleteStudentSuccess,(state,{id})=>({...state,students:state.students.filter(s=>s.id!==id),loading:false,error:null})),
    on(StudentActions.deleteStudentFailure,(state,{error})=>({...state,loading:false,error})),
   
    on(StudentActions.deleteAllStudents,(state)=>({...state,loading:true,error:null})),
    on(StudentActions.deleteAllStudentsSuccess,(state)=>({...state,students:[],loading:false,error:null})),
    on(StudentActions.deleteAllStudentsFailure,(state,{error})=>({...state,loading:false,error})),

)

