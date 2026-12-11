import { Component } from '@angular/core';
import { SwayamHeroComponent } from '../swayam-hero/swayam-hero.component';
import { SwayamIntroComponent } from '../swayam-intro/swayam-intro.component';
import { SwayamNoticeComponent } from '../swayam-notice/swayam-notice.component';
import { SwayamResourcesComponent } from '../swayam-resources/swayam-resources.component';
import { SwayamCtaComponent } from '../swayam-cta/swayam-cta.component';
import { NewsletterSectionComponent } from '../../../components/newsletter-section/newsletter-section.component';
@Component({
  selector: 'app-swayam',
  imports: [SwayamHeroComponent, SwayamIntroComponent, SwayamNoticeComponent, SwayamResourcesComponent,
    SwayamCtaComponent, NewsletterSectionComponent
  ],
  templateUrl: './swayam.component.html',
  styleUrl: './swayam.component.css'
})
export class SwayamComponent {

}
