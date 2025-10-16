import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { decrement, increment, reset } from '../State/counter.actions';
import { AppState } from 'src/app/Store/app.state';

@Component({
  selector: 'app-counter-button',
  templateUrl: './counter-button.component.html',
  styleUrls: ['./counter-button.component.css']
})
export class CounterButtonComponent {

  private store = inject(Store<AppState>)

  onIncrement() {
    this.store.dispatch(increment())
  }
  
  onDecrement() {
    this.store.dispatch(decrement())
  }
  
  onReset() {
    this.store.dispatch(reset())
  }


}
