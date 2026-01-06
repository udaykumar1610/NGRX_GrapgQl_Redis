import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { baseUrl } from '../../config/utils';
import { Student } from '../models/student.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentsService {

  constructor(private http:HttpClient) { }
   apiUrl=baseUrl+'/students';


   createStudent(data:Student):Observable<any>{
    return this.http.post<any>(`${this.apiUrl}/create`,data);
   }

   getAllStudents():Observable<any>{
    return this.http.get<any>(`${this.apiUrl}/getAll`);
   }

   getStudentById(id:number):Observable<Student>{
    return this.http.get<any>(`${this.apiUrl}/get/${id}`);
   }

   updateStudent(id:number,data:Student):Observable<any>{
    return this.http.put<any>(`${this.apiUrl}/update/${id}`,data);
   }

   deleteStudent(id:number):Observable<any>{
    return this.http.delete<any>(`${this.apiUrl}/delete/${id}`);
   }

   deleteAllStudents():Observable<any>{
    return this.http.delete<any>(`${this.apiUrl}/deleteAll`);
   }
}
