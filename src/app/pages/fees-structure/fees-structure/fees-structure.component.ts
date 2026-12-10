import { Component } from '@angular/core';
import { FeeBannerComponent } from '../fee-banner/fee-banner.component';
import { FeeHighlightsComponent } from '../fee-highlights/fee-highlights.component';
import { FeePaymentComponent } from '../fee-payment/fee-payment.component';
import { FeeFaqComponent } from '../fee-faq/fee-faq.component';
import { NewsletterSectionComponent } from '../../../components/newsletter-section/newsletter-section.component';

@Component({
  selector: 'app-fees-structure',
  imports: [FeeBannerComponent,FeeHighlightsComponent,FeePaymentComponent,
    FeeFaqComponent,NewsletterSectionComponent],
  templateUrl: './fees-structure.component.html',
  styleUrl: './fees-structure.component.css'
})
export class FeesStructureComponent {

}
