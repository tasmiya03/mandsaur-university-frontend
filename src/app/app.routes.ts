import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutUsComponent } from './pages/about/about-us/about-us.component'; 
import { DepartmentComponent } from './pages/department/department/department.component';
import { AdmissionComponent } from './pages/admission/admission/admission.component';
import { ApplicationFormComponent } from './pages/admission/application-form/application-form.component'; 
import { PlacementsComponent } from './pages/placements/placements/placements.component';
import { LifeAtMuComponent } from './pages/life-at-mu/life-at-mu.component';
import { PhdEntranceExamComponent } from './pages/phd-entrance-exam/phd-entrance-exam.component';
import { AlumniComponent } from './pages/alumni/alumni.component';
import { CareerComponent } from './pages/career/career.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },
  { path: 'about', component: AboutUsComponent, pathMatch: 'full' },
  { path: 'department', component: DepartmentComponent, pathMatch: 'full' },
  { path: 'admission/admission-procedure', component: AdmissionComponent, pathMatch: 'full' },
  { path: 'admission/application-form', component: ApplicationFormComponent, pathMatch: 'full' },
  { path: 'placements', component: PlacementsComponent, pathMatch: 'full' },
  { path: 'life-at-mu', component: LifeAtMuComponent, pathMatch: 'full' },
  { path: 'research/phd-programs', component: PhdEntranceExamComponent, pathMatch: 'full' },
  { path: 'alumni', component: AlumniComponent, pathMatch: 'full' },
  { path: 'career', component: CareerComponent, pathMatch: 'full' },

];
