import { Component } from '@angular/core';
// import { CounterComponent } from "./counter/counter.component";
import { ProductsComponent } from "./products/products.component";
import { StudentsComponent } from "./students/students.component";
import { EmployeesComponent } from "./employees/employees.component";
import { GqlProductComponent } from './gql-product/gql-product.component';

@Component({
  selector: 'app-root',
  imports: [GqlProductComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'ngrxpractice';
}
