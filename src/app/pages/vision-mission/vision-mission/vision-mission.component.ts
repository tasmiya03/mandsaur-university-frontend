
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewsletterSectionComponent } from '../../../components/newsletter-section/newsletter-section.component';

@Component({
  selector: 'app-vision-mission',
  standalone: true,
  imports: [CommonModule, NewsletterSectionComponent],
  templateUrl: './vision-mission.component.html',
  styleUrl: './vision-mission.component.css'
})
export class VisionMissionComponent {

  goals = [
    {
      number: '01',
      title: 'Comprehensive Learning',
      description: 'To unleash full human potential by offering cutting-edge and comprehensive learning programs.',
      icon: 'bi-book-half'
    },
    {
      number: '02',
      title: 'Innovation & Knowledge',
      description: 'To promote a culture of innovation and contribute to the creation of new knowledge.',
      icon: 'bi-lightbulb'
    },
    {
      number: '03',
      title: 'Industry-Academia Collaboration',
      description: 'To create opportunities for industry-academia collaboration.',
      icon: 'bi-buildings'
    },
    {
      number: '04',
      title: 'Industry Readiness',
      description: 'To facilitate industry readiness and knowledge application for effective contribution in the development of our nation.',
      icon: 'bi-briefcase'
    },
    {
      number: '05',
      title: 'Entrepreneurship',
      description: 'To provide opportunities for entrepreneurship.',
      icon: 'bi-rocket-takeoff'
    }
  ];

}
