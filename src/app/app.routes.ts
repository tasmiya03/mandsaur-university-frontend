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
import { ContactComponent } from './pages/contact/contact.component';
import { WhyChooseComponent } from './pages/why-choose/why-choose.component';
import { LoginComponent } from './pages/account/login/login.component';
import { RegisterComponent } from './pages/account/register/register.component';
import { ForgotPasswordComponent } from './pages/account/forgot-password/forgot-password.component';
import { NewsDetailComponent } from './pages/news-detail/news-detail.component';
import { ExaminationNotificationComponent } from './pages/examination-notification/examination-notification.component';
import { LibraryComponent } from './pages/library/library/library.component';
import { ChancellorComponent } from './pages/chancellor/chancellor/chancellor.component';
import { ScholarshipsAidsComponent } from './pages/scholarship/scholarships-aids/scholarships-aids.component';
import { EligibilityEntranceExamsComponent } from './pages/eligibility-entrance-exams/eligibility-entrance-exams/eligibility-entrance-exams.component';
import { FeesStructureComponent } from './pages/fees-structure/fees-structure/fees-structure.component';
import { IqacComponent } from './pages/iqac/iqac/iqac.component';
import { IicmuComponent } from './pages/iicmu/iicmu/iicmu.component';
import { VisionMissionComponent } from './pages/vision-mission/vision-mission/vision-mission.component';
import { SwayamComponent } from './pages/swayam/swayam/swayam.component';
export const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },
  { path: 'about', component: AboutUsComponent, pathMatch: 'full' },
  { path: 'department', component: DepartmentComponent, pathMatch: 'full' },
  { path: 'admission/admission-procedure', component: AdmissionComponent, pathMatch: 'full' },
  { path: 'admission/application-form', component: ApplicationFormComponent, pathMatch: 'full' },
  { path: 'admissions/scholarships', component: ScholarshipsAidsComponent, pathMatch: 'full' },
  { path: 'admissions/eligibility', component: EligibilityEntranceExamsComponent, pathMatch: 'full' },
  { path: 'admissions/fees-structure', component: FeesStructureComponent, pathMatch: 'full' },
  { path: 'placements', component: PlacementsComponent, pathMatch: 'full' },
  { path: 'life-at-mu', component: LifeAtMuComponent, pathMatch: 'full' },
  { path: 'research/phd-programs', component: PhdEntranceExamComponent, pathMatch: 'full' },
  { path: 'alumni', component: AlumniComponent, pathMatch: 'full' },
  { path: 'career', component: CareerComponent, pathMatch: 'full' },
  { path: 'why-choose', component: WhyChooseComponent, pathMatch: 'full' },
  { path: 'contact', component: ContactComponent, pathMatch: 'full' },
  { path: 'login', component: LoginComponent, pathMatch: 'full' },
  { path: 'register', component: RegisterComponent, pathMatch: 'full' },
  { path: 'forgot-password', component: ForgotPasswordComponent, pathMatch: 'full' },
  { path: 'news-detail', component: NewsDetailComponent, pathMatch: 'full' },
  { path: 'examination-notification', component: ExaminationNotificationComponent, pathMatch: 'full' },
  { path: 'life/library', component: LibraryComponent, pathMatch: 'full' },
  { path: 'about/chancellor-message', component: ChancellorComponent, pathMatch: 'full' },
  { path: 'about/vision-mission', component: VisionMissionComponent, pathMatch: 'full' },
  { path: 'internal-quality-assurance-cell-iqac', component: IqacComponent, pathMatch: 'full' },
  { path: 'IicmuComponent', component: IicmuComponent, pathMatch: 'full' },
  { path: 'swayam', component: SwayamComponent, pathMatch: 'full' },

  

];
