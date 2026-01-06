
import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as StudentsActions from './student.action';
import { StudentsService } from '../../services/students.service';
import { catchError, map, mergeMap, of, tap } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable()
export class StudentEffects {

  private actions$ = inject(Actions);
  private svc = inject(StudentsService);
  private snack = inject(MatSnackBar);

  load$ = createEffect(() =>
    this.actions$.pipe(
      ofType(StudentsActions.loadStudents),
      mergeMap(() =>
        this.svc.getAllStudents().pipe(
          map(res => {
            const students = res?.data ?? []; // backend wrapper {status, message, data}
            return StudentsActions.loadStudentsSuccess({ students });
          }),
          catchError(error => of(StudentsActions.loadstudentFailure({ error })))
        )
      )
    )
  );

  create$ = createEffect(() =>
    this.actions$.pipe(
      ofType(StudentsActions.createStudent),
      mergeMap(({ student }) =>
        this.svc.createStudent(student).pipe(
          map(res => {
            const created = res?.data;
            return StudentsActions.createStudentSuccess({ student: created });
          }),
          catchError(error => of(StudentsActions.createStudentFailure({ error })))
        )
      )
    )
  );

  update$ = createEffect(() =>
    this.actions$.pipe(
      ofType(StudentsActions.updateStudent),
      mergeMap(({ id, student }) =>
        this.svc.updateStudent(id, student).pipe(
          map(res => {
            // const updated = res?.data;
            const updated = student;

            return StudentsActions.updateStudentSuccess({ student: updated });
          }),
          catchError(error => of(StudentsActions.updateStudentFailure({ error })))
        )
      )
    )
  );

  delete$ = createEffect(() =>
    this.actions$.pipe(
      ofType(StudentsActions.deleteStudent),
      mergeMap(({ id }) =>
        this.svc.deleteStudent(id).pipe(
          map(() => StudentsActions.deleteStudentSuccess({ id })),
          catchError(error => of(StudentsActions.deleteStudentFailure({ error })))
        )
      )
    )
  );

  deleteAll$ = createEffect(() =>
    this.actions$.pipe(
      ofType(StudentsActions.deleteAllStudents),
      mergeMap(() =>
        this.svc.deleteAllStudents().pipe(
          map(() => StudentsActions.deleteAllStudentsSuccess()),
          catchError(error => of(StudentsActions.deleteAllStudentsFailure({ error })))
        )
      )
    )
  );

  // ✅ success toasts
  notifySuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(
          StudentsActions.loadStudentsSuccess,
          StudentsActions.createStudentSuccess,
          StudentsActions.updateStudentSuccess,
          StudentsActions.deleteStudentSuccess,
          StudentsActions.deleteAllStudentsSuccess
        ),
        tap(action => {
          let msg = 'Success';
          if (action.type === StudentsActions.loadStudentsSuccess.type) msg = 'Students loaded';
          if (action.type === StudentsActions.createStudentSuccess.type) msg = 'Student created';
          if (action.type === StudentsActions.updateStudentSuccess.type) msg = 'Student updated';
          if (action.type === StudentsActions.deleteStudentSuccess.type) msg = 'Student deleted';
          if (action.type === StudentsActions.deleteAllStudentsSuccess.type) msg = 'All students deleted';
          this.snack.open(msg, 'Close', { duration: 3000 });
        })
      ),
    { dispatch: false }
  );

  // ✅ error toasts
  notifyError$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(
          StudentsActions.loadstudentFailure,
          StudentsActions.createStudentFailure,
          StudentsActions.updateStudentFailure,
          StudentsActions.deleteStudentFailure,
          StudentsActions.deleteAllStudentsFailure
        ),
        tap(action => {
          const err: any = (action as any).error;
          const message =
            err?.error?.message || err?.message || 'Operation failed';
          this.snack.open(message, 'Close', { duration: 4000 });
        })
      ),
    { dispatch: false }
  );
}
