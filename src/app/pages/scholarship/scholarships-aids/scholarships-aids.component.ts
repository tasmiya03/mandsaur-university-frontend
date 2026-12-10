
import { Component } from '@angular/core';  
import { ScholarshipHeroComponent } from '../scholarship-hero/scholarship-hero.component';
import { ScholarshipSupportComponent } from '../scholarship-support/scholarship-support.component';
import { ScholarshipDownloadComponent } from '../scholarship-download/scholarship-download.component';
import { ScholarshipStepsComponent } from '../scholarship-steps/scholarship-steps.component';
import { ScholarshipCtaComponent } from '../scholarship-cta/scholarship-cta.component';
import { NewsletterSectionComponent } from '../../../components/newsletter-section/newsletter-section.component';
@Component({
  selector: 'app-scholarships-aids',
  standalone: true,
  imports: [ScholarshipHeroComponent, ScholarshipSupportComponent, ScholarshipDownloadComponent,
    ScholarshipStepsComponent,ScholarshipCtaComponent,NewsletterSectionComponent
  ],
  templateUrl: './scholarships-aids.component.html',
  styleUrls: ['./scholarships-aids.component.css']
})
export class ScholarshipsAidsComponent {


  
}
