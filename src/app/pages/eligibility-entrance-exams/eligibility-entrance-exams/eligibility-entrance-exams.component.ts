import { Component } from '@angular/core';
import { EeBannerComponent } from '../ee-banner/ee-banner.component';
import { EeHighlightsComponent } from '../ee-highlights/ee-highlights.component';
import { EeOverviewComponent } from '../ee-overview/ee-overview.component';
import { EeEligibilityTableComponent } from '../ee-eligibility-table/ee-eligibility-table.component';
import { EeExamsComponent } from '../ee-exams/ee-exams.component';
import { EeCtaComponent } from '../ee-cta/ee-cta.component';
import { NewsletterSectionComponent } from '../../../components/newsletter-section/newsletter-section.component';
@Component({
  selector: 'app-eligibility-entrance-exams',
  imports: [EeBannerComponent,EeHighlightsComponent,EeOverviewComponent,EeEligibilityTableComponent,
    EeExamsComponent,EeCtaComponent,NewsletterSectionComponent
  ],
  templateUrl: './eligibility-entrance-exams.component.html',
  styleUrl: './eligibility-entrance-exams.component.css'
})
export class EligibilityEntranceExamsComponent {

}
