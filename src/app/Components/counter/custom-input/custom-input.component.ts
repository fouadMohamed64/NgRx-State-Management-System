import { Component, inject } from '@angular/core';
import { CounterState } from '../State/counter.state';
import { Store } from '@ngrx/store';
import { customIncrement, toggleCustomInput } from '../State/counter.actions';
import { getToggle } from '../State/counter.selector';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-custom-input',
  templateUrl: './custom-input.component.html',
  styleUrls: ['./custom-input.component.css']
})
export class CustomInputComponent {

  customValue: number = 0;
  showButton$: Observable<boolean> | null = null;

  store: Store<{ counter: CounterState }> = inject(Store);

  ngOnInit() {
    this.showButton$ = this.store.select(getToggle)
    // this.store.select(getToggle).subscribe(toggle => {
    //   console.log('obs called from custom input component')
    //   this.showButton = toggle
    // });
  }


  onCustomValueBtnClicked() {
    this.store.dispatch(customIncrement({ value: +this.customValue }))
  }

  onToggle() {
    this.store.dispatch(toggleCustomInput())
  }

}
