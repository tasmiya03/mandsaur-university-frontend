import { Component } from '@angular/core';
import { SiteHeaderComponent } from '../../components/site-header/site-header.component';
import { HeroComponent } from '../../components/hero/hero.component';
import { AboutSectionComponent } from '../../components/about-section/about-section.component';
import { UniversityStatisticsComponent } from '../../components/university-statistics/university-statistics.component';
import { CoursesSectionComponent } from '../../components/courses-section/courses-section.component';
import { CampusSectionComponent } from '../../components/campus-section/campus-section.component';
@Component({
  selector: 'app-home',
  imports: [SiteHeaderComponent, HeroComponent, AboutSectionComponent,UniversityStatisticsComponent, CoursesSectionComponent, 
      CampusSectionComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
