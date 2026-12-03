import { Component } from '@angular/core';
import { AdmApplicationFormComponent } from '../adm-application-form/adm-application-form.component';
import { AdmFormAsideComponent } from '../adm-form-aside/adm-form-aside.component';
import { AdmHeroComponent } from '../adm-hero/adm-hero.component';
import { NewsletterSectionComponent } from '../../../components/newsletter-section/newsletter-section.component';
@Component({
  selector: 'app-application-form',
  imports: [AdmApplicationFormComponent,AdmFormAsideComponent,AdmHeroComponent, NewsletterSectionComponent],
  templateUrl: './application-form.component.html',
  styleUrl: './application-form.component.css'
})
export class ApplicationFormComponent {

}
