import { Component } from '@angular/core';
import { select, Store } from '@ngrx/store';
import { Appsate } from '../states/app.state';
import { selectCount } from '../states/counter/counter.selector';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { decrement, increment, reset } from '../states/counter/counter.action';

@Component({
  selector: 'app-counter',
  imports: [AsyncPipe],
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.css'
})
export class CounterComponent {
   count$:Observable<number>;

  constructor(private store:Store<Appsate>){

    this.count$=this.store.select(selectCount);
  }

  increment(){
    this.store.dispatch(increment())
  }

  decrement(){
    this.store.dispatch(decrement())
  }

  reset(){
    this.store.dispatch(reset());
  }
}
