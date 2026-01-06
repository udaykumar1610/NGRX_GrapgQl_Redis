import { Injectable } from '@angular/core';
import { baseUrl } from '../../config/utils';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employee } from '../models/employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

   apiUrl=baseUrl+'/employee';
  constructor(private http:HttpClient) { }

  getllEmployee():Observable<any>{
    return this.http.get(`${this.apiUrl}/get`);
  
  }

  getEmployeeById(id:number):Observable<any>{
    return this.http.get(`${this.apiUrl}/get/${id}`);
  }

  createEmployee(employee:Employee):Observable<any>{
    return this.http.post(`${this.apiUrl}/create`,employee);
  }

  updateEmployee(id:number,employee:Employee):Observable<any>{
    return this.http.put(`${this.apiUrl}/update/${id}`,employee);
  }

  deleteEmployee(id:number):Observable<any>{
    return this.http.delete(`${this.apiUrl}/delete/${id}`);
  }

  deleteAllEmployee():Observable<any>{
    return this.http.delete(`${this.apiUrl}/deleteAll`);
  }

}
