import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CounterComponent } from './Components/counter/counter.component';
import { CoursesComponent } from './Components/courses/courses.component';

const routes: Routes = [
  {path: 'counter', component: CounterComponent, title: 'counter'},
  {path: 'courses', component: CoursesComponent, title: 'courses'},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
