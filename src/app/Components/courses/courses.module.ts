import { NgModule } from "@angular/core";
import { CourseCardComponent } from "./course-card/course-card.component";
import { CoursesComponent } from "./courses.component";
import { AddCourseComponent } from "./add-course/add-course.component";
import { RouterModule, Routes } from "@angular/router";
import { CommonModule } from "@angular/common";
import { ReactiveFormsModule } from "@angular/forms";
import { StoreModule } from "@ngrx/store";
import { coursesReducer } from "./State/courses.reducer";
import { COURSES_STATE } from "src/app/constants";

const routes: Routes = [
    { path: '', component: CoursesComponent, title: 'Courses' }
]

@NgModule({
    declarations: [
        CourseCardComponent,
        CoursesComponent,
        AddCourseComponent,
    ],
    imports: [
        CommonModule,
        ReactiveFormsModule,
        RouterModule.forChild(routes),
        StoreModule.forFeature(COURSES_STATE, coursesReducer)
    ],
    exports: []
})
export class CoursesModule { }