import { Component } from '@angular/core';
import { IicmuBannerComponent } from '../iicmu-banner/iicmu-banner.component';
import { IicmuOverviewComponent } from '../iicmu-overview/iicmu-overview.component';
import { IicmuEligibilityComponent } from '../iicmu-eligibility/iicmu-eligibility.component';
import { IicmuOfferingsComponent } from '../iicmu-offerings/iicmu-offerings.component';
import { IicmuFacilitiesComponent } from '../iicmu-facilities/iicmu-facilities.component';
import { IicmuApplyComponent } from '../iicmu-apply/iicmu-apply.component';
import { IicmuCtaComponent } from '../iicmu-cta/iicmu-cta.component';  
import { NewsletterSectionComponent } from '../../../components/newsletter-section/newsletter-section.component';
@Component({
  selector: 'app-iicmu',
  imports: [IicmuBannerComponent, IicmuOverviewComponent, IicmuEligibilityComponent,IicmuOfferingsComponent,
    IicmuFacilitiesComponent,IicmuApplyComponent,IicmuCtaComponent,NewsletterSectionComponent
  ],
  templateUrl: './iicmu.component.html',
  styleUrl: './iicmu.component.css'
})
export class IicmuComponent {

}
