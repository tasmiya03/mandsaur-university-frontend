import { Component } from '@angular/core';
import { AdmHeroComponent } from '../adm-hero/adm-hero.component';
import { AdmJourneyComponent } from '../adm-journey/adm-journey.component';
import { AdmIntroComponent } from '../adm-intro/adm-intro.component';
import { AdmFaqComponent } from '../adm-faq/adm-faq.component';
import { NewsletterSectionComponent } from '../../../components/newsletter-section/newsletter-section.component';
@Component({
  selector: 'app-admission',
  imports: [AdmHeroComponent,AdmJourneyComponent,AdmIntroComponent, AdmFaqComponent, NewsletterSectionComponent],
  templateUrl: './admission.component.html',
  styleUrl: './admission.component.css'
})
export class AdmissionComponent {

}
