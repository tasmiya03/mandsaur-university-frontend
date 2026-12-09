import { Component } from '@angular/core';
import { ChancellorBannerComponent } from '../chancellor-banner/chancellor-banner.component';
import { ChancellorMessageComponent } from '../chancellor-message/chancellor-message.component';
import { ChancellorCtaComponent } from '../chancellor-cta/chancellor-cta.component';
import { NewsletterSectionComponent } from '../../../components/newsletter-section/newsletter-section.component';
@Component({
  selector: 'app-chancellor',
  imports: [ChancellorBannerComponent, ChancellorMessageComponent,ChancellorCtaComponent,NewsletterSectionComponent],
  templateUrl: './chancellor.component.html',
  styleUrl: './chancellor.component.css'
})
export class ChancellorComponent {

}
