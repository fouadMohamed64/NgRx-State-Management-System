import { NgModule, isDevMode } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './Components/home/home.component';
import { CoursesComponent } from './Components/courses/courses.component';
import { CounterComponent } from './Components/counter/counter.component';
import { CounterValueComponent } from './Components/counter/counter-value/counter-value.component';
import { CounterButtonComponent } from './Components/counter/counter-button/counter-button.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { StoreModule } from '@ngrx/store';
import { CustomInputComponent } from './Components/counter/custom-input/custom-input.component';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { appReducer } from './Store/app.state';
import { HeaderComponent } from './Components/header/header.component';
import { CourseCardComponent } from './Components/courses/course-card/course-card.component';
import { AddCourseComponent } from './Components/courses/add-course/add-course.component';
// import { counterReducer } from './Components/counter/State/counter.reducer';
// import { coursesReducer } from './Components/courses/State/courses.reducer';


@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    CoursesComponent,
    CounterComponent,
    CounterValueComponent,
    CounterButtonComponent,
    CustomInputComponent,
    HeaderComponent,
    CourseCardComponent,
    AddCourseComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    StoreModule.forRoot(appReducer),
    StoreDevtoolsModule.instrument({ maxAge: 25, logOnly: !isDevMode() })
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
