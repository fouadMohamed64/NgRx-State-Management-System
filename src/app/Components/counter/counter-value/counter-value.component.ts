import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable, Subscription } from 'rxjs';
import { CounterState } from '../State/counter.state';
import { getCounter } from '../State/counter.selector';
import { AppState } from 'src/app/Store/app.state';


@Component({
  selector: 'app-counter-value',
  templateUrl: './counter-value.component.html',
  styleUrls: ['./counter-value.component.css']
})
export class CounterValueComponent {

  // private store = inject(Store<{ counter: CounterState }>)
  private store = inject(Store<AppState>)
  counter$: Observable<number> | null = null;
  // counterSubscription: Subscription | null = null;

  ngOnInit() {

    this.counter$ = this.store.select(getCounter);

    // this.counterSubscription = this.store.select(getCounter)
      // .subscribe((count) => {
      //   console.log(' obs called from counter-value-compoent')
      //   this.counter = count;
      // })
  }
  // ngOnDestroy() {
  //   this.counterSubscription?.unsubscribe()
  // }
}
