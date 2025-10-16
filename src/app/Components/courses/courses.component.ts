import { Component, inject } from '@angular/core';
import { Course } from 'src/app/Models/course.model';
import { Store } from '@ngrx/store';
import { AppState } from 'src/app/Store/app.state';
import { getCourses, showCreateForm } from './State/courses.selector';
import { Observable } from 'rxjs';
import { setEditMode, showForm } from './State/courses.action';

@Component({
  selector: 'app-courses',
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.css']
})
export class CoursesComponent {

  courses$: Observable<Course[]> | null = null;
  showForm$: Observable<boolean> | null = null;

  private store: Store<AppState> = inject(Store);

  ngOnInit() {
    this.courses$ = this.store.select(getCourses);
    this.showForm$ = this.store.select(showCreateForm)
  }

  showCreateForm() {
    this.store.dispatch(setEditMode({ editMode: false }));
    this.store.dispatch(showForm({ value: true }));
    console.log('clicked ')
  }

}
