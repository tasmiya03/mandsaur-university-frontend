import { Component } from '@angular/core';
import { DeptHeroComponent } from '../dept-hero/dept-hero.component';
import { DeptSubnavComponent } from '../dept-subnav/dept-subnav.component';
import { DeptAboutComponent } from '../dept-about/dept-about.component';
import { DeptProgramsComponent } from '../dept-programs/dept-programs.component';
import { DeptLabsComponent } from '../dept-labs/dept-labs.component';
import { DeptFacultyComponent } from '../dept-faculty/dept-faculty.component';
import { DeptCareerComponent } from '../dept-career/dept-career.component';
import { DeptTestimonialsComponent } from '../dept-testimonials/dept-testimonials.component';
import { TopRecruitersSectionComponent } from '../../../components/top-recruiters-section/top-recruiters-section.component';
import { NewsletterSectionComponent } from '../../../components/newsletter-section/newsletter-section.component';
import { DeptAlumniComponent } from '../dept-alumni/dept-alumni.component';
@Component({
  selector: 'app-department',
  imports: [DeptHeroComponent,DeptSubnavComponent,DeptAboutComponent,
    DeptProgramsComponent,DeptLabsComponent,DeptFacultyComponent,DeptCareerComponent,DeptTestimonialsComponent,
    TopRecruitersSectionComponent,NewsletterSectionComponent,DeptAlumniComponent ],
  templateUrl: './department.component.html',
  styleUrl: './department.component.css'
})
export class DepartmentComponent {

}
