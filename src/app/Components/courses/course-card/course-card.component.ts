import { Component, inject, Input } from '@angular/core';
import { Store } from '@ngrx/store';
import { Course } from 'src/app/Models/course.model';
import { AppState } from 'src/app/Store/app.state';
import { deleteCourse, setEditMode, setSelectedCourse, showForm } from '../State/courses.action';

@Component({
  selector: 'app-course-card',
  templateUrl: './course-card.component.html',
  styleUrls: ['./course-card.component.css']
})
export class CourseCardComponent {

  private store: Store<AppState> = inject(Store);

  @Input() course!: Course;

  onCourseEdit() {
    this.store.dispatch(showForm({ value: true }));
    this.store.dispatch(setEditMode({ editMode: true }));
    this.store.dispatch(setSelectedCourse({ course: this.course }));
  }

  onDeleteCourse() {
    let comfirmDelete = confirm('are you sure ? ');
    if(comfirmDelete) this.store.dispatch(deleteCourse({ id: this.course.id }))
  }

}
