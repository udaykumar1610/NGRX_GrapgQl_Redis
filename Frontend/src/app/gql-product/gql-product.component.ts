import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { GqlProduct } from '../models/gqlProduct.model';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Appsate } from '../states/app.state';
import { selectAllGqlProducts, selectGqlProductLoading } from '../states/gqlProducts/gqlProduct.selectors';
import * as GqlProductActions from '../states/gqlProducts/gqlProduct.actions';
import { CommonModule } from '@angular/common';
import {  MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import {  MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatProgressBarModule } from '@angular/material/progress-bar';

import {MatCheckboxModule} from '@angular/material/checkbox';

@Component({
  selector: 'app-gql-product',
  imports: [ReactiveFormsModule, CommonModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, MatTableModule, MatProgressBarModule,MatCheckboxModule],
  templateUrl: './gql-product.component.html',
  styleUrl: './gql-product.component.css',
  standalone:true
})
export class GqlProductComponent {
  gqlProducts$!:Observable<GqlProduct[]>;
  loading$!:Observable<boolean>;
  error$!:Observable<string | null>;
  form!:FormGroup;
  editMode:boolean=false;
   displayedColumns: string[] = ['id', 'productName', 'price', 'quantity', 'manufacture','rating','category','inStock', 'actions'];


  constructor(private store:Store<Appsate>,private fb:FormBuilder){}

  ngOnInit(){
    this.gqlProducts$=this.store.select(selectAllGqlProducts);
    this.loading$=this.store.select(selectGqlProductLoading);

    this.form=this.fb.group({
      id:[null],
      productName:['',Validators.required],
      price:[0,Validators.required],
      quantity:[0,Validators.required],
      manufacture:['',Validators.required],
      rating:[0,Validators.required],
      description:['',Validators.required],
      category:['',Validators.required],
      inStock:[false]


    });

    this.store.dispatch(GqlProductActions.loadGqlProduct());

  }


  submit(){
    if(this.form.invalid) return;

    const values=this.form.value as GqlProduct;

    if(this.editMode && values.id){
      this.store.dispatch(GqlProductActions.updateGqlProduct({id:values.id,gqlProduct:values}));

    }else{
      const payload={...values};
      delete payload.id;
      this.store.dispatch(GqlProductActions.createGqlProduct({gqlProduct:payload}));
    }
    this.form.reset();
    this.editMode=false;
  }

  editGqlProduct(gqlProduct:GqlProduct){
    this.editMode=true;
    this.form.patchValue(gqlProduct);
  }

  cancelEdit(){
    this.editMode=false;
    this.form.reset();
  }

  deleteGqlProduct(id?:number){
    if(!id) return;
    if(confirm('Are you sure to delete this product?')){
    this.store.dispatch(GqlProductActions.deleteGqlProduct({id}));
    }
  }



}
