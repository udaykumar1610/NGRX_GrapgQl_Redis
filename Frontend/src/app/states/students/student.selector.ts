import { createFeatureSelector, createSelector } from "@ngrx/store";
import { StudentState } from "./student.reducer";


const selectStudentState=createFeatureSelector<StudentState>('students');

export const selectAllStudents=createSelector(selectStudentState,s=>s.students);
export const selectStudentLoading=createSelector(selectStudentState,s=>s.loading);
export const selectStudentError=createSelector(selectStudentState,s=>s.error);
export const selectStudentsCount = createSelector(selectAllStudents, list => list.length);
