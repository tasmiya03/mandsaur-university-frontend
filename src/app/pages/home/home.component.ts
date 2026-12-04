import { Component } from '@angular/core';
// import { SiteHeaderComponent } from '../../components/site-header/site-header.component';
import { HeroComponent } from '../../components/hero/hero.component';
import { AboutSectionComponent } from '../../components/about-section/about-section.component';
import { UniversityStatisticsComponent } from '../../components/university-statistics/university-statistics.component';
import { CoursesSectionComponent } from '../../components/courses-section/courses-section.component';
import { CampusSectionComponent } from '../../components/campus-section/campus-section.component';
import { TopRecruitersSectionComponent } from '../../components/top-recruiters-section/top-recruiters-section.component';
import { NewsEventSectionComponent } from '../../components/news-event-section/news-event-section.component';
import { NewsletterSectionComponent } from '../../components/newsletter-section/newsletter-section.component';
import { FinalCtaComponent } from '../../components/final-cta/final-cta.component';
// import { FooterComponent } from '../../components/footer/footer.component';
@Component({
  selector: 'app-home',
  imports: [  HeroComponent, AboutSectionComponent,UniversityStatisticsComponent, CoursesSectionComponent, 
      CampusSectionComponent, TopRecruitersSectionComponent, NewsEventSectionComponent,NewsletterSectionComponent, FinalCtaComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
