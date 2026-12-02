import { Component } from '@angular/core';
import { AboutHeroComponent } from '../about-hero/about-hero.component';
import { AboutIntroComponent } from '../about-intro/about-intro.component';
import { AboutPhilosophyComponent } from '../about-philosophy/about-philosophy.component';
import { AboutLeadershipComponent } from '../about-leadership/about-leadership.component';
import { AboutDisclosureComponent } from '../about-disclosure/about-disclosure.component';
import { NewsletterSectionComponent } from '../../../components/newsletter-section/newsletter-section.component';
@Component({
  selector: 'app-about-us',
  imports: [AboutHeroComponent, AboutIntroComponent, AboutPhilosophyComponent, AboutLeadershipComponent, AboutDisclosureComponent,NewsletterSectionComponent],
  templateUrl: './about-us.component.html',
  styleUrl: './about-us.component.css'
})
export class AboutUsComponent {

}
