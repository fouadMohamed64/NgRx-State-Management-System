import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CoursesComponent } from './Components/courses/courses.component';
import { HomeComponent } from './Components/home/home.component';

const routes: Routes = [

  { path: '', component: HomeComponent, title: 'Home' },
  { path: 'counter', loadChildren: () => import('./Components/counter/counter.module').then(mod => mod.CounterModule) },
  { path: 'courses', loadChildren: () => import('./Components/courses/courses.module').then(mod => mod.CoursesModule) },
  { path: 'auth', loadChildren: () => import('./Auth/auth.module').then((mod) => mod.AuthModule) }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
