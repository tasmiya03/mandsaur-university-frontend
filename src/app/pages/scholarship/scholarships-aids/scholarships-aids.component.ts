
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-scholarships-aids',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './scholarships-aids.component.html',
  styleUrls: ['./scholarships-aids.component.css']
})
export class ScholarshipsAidsComponent {

  supportAreas = [
    {
      no: '01',
      icon: 'bi-award',
      title: 'Merit-Based Opportunities',
      text: 'Explore scholarship opportunities that recognise academic achievement and encourage students to pursue their educational goals.'
    },
    {
      no: '02',
      icon: 'bi-bank',
      title: 'Government Scholarship Schemes',
      text: 'Students can explore applicable government scholarship schemes and review their eligibility through the respective official portals.'
    },
    {
      no: '03',
      icon: 'bi-person-check',
      title: 'Scholarship Guidance',
      text: 'Get guidance on available scholarship opportunities, eligibility requirements and the application process.'
    }
  ];

  benefits = [
    'Explore scholarship opportunities relevant to your education.',
    'Understand the eligibility requirements before applying.',
    'Refer to official scholarship portals for scheme details.',
    'Seek guidance when you need help with the application process.'
  ];

}
