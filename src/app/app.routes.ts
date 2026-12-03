import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutUsComponent } from './pages/about/about-us/about-us.component'; 
import { DepartmentComponent } from './pages/department/department/department.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },
  { path: 'about', component: AboutUsComponent, pathMatch: 'full' },
  { path: 'department', component: DepartmentComponent, pathMatch: 'full' },

];
