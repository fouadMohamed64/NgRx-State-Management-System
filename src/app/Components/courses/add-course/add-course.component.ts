import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { AppState } from 'src/app/Store/app.state';
import { createCourse, setEditMode, showForm } from '../State/courses.action';
import { getEditMode, getSelectedCourse } from '../State/courses.selector';
import { Course } from 'src/app/Models/course.model';

@Component({
  selector: 'app-add-course',
  templateUrl: './add-course.component.html',
  styleUrls: ['./add-course.component.css']
})
export class AddCourseComponent {
  courseForm!: FormGroup;
  editMode: boolean = false;
  course!: Course | null;

  constructor(private fb: FormBuilder, private store: Store<AppState>) { }

  ngOnInit() {
    this.store.select(getEditMode).subscribe((value) => {
      this.editMode = value;
    })
    this.init();
    this.subscribeToSelectedCourse();
  }

  init() {
    this.courseForm = this.fb.group({
      title: [null],
      description: [null],
      image: [null],
      auther: [null],
      price: [null],
    });
  }

  subscribeToSelectedCourse() {
    this.store.select(getSelectedCourse).subscribe((data) => {
      this.course = data;
    })
    if (this.editMode && this.course) {
      this.courseForm.patchValue(this.course)
    } else {
      this.courseForm.reset();
    }
  }

  closePopup() {
    this.store.dispatch(showForm({ value: false }))
    // this.store.dispatch(setEditMode({ editMode: false }));
  }

  onCreateCourse() {
    this.store.dispatch(createCourse({ course: this.courseForm.value }))
    this.closePopup()
  }
}
