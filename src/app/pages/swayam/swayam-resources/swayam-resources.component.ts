import { Component } from '@angular/core';
import { NgFor, NgClass } from '@angular/common';

@Component({
  selector: 'app-swayam-resources',
  standalone: true,
  imports: [NgFor, NgClass],
  templateUrl: './swayam-resources.component.html',
  styleUrls: ['./swayam-resources.component.css', '../swayam/swayam.component.css']
})
export class SwayamResourcesComponent {
  resources = [
    {
      icon: 'bi-calendar-event',
      title: 'Timelines',
      text: 'Check enrolment, exam and result dates for the semester.',
      link: 'https://bit.ly/45cp0fx',
      cta: 'View Timelines'
    },
    {
      icon: 'bi-journal-text',
      title: 'Tentative Course List',
      text: 'Browse the tentative list of courses offered this semester.',
      link: 'https://bit.ly/43gyeoz',
      cta: 'View Course List'
    },
    {
      icon: 'bi-box-arrow-in-right',
      title: 'To Join',
      text: 'Register and enrol for NPTEL courses on the official portal.',
      link: 'https://onlinecourses.nptel.ac.in/',
      cta: 'Join Now'
    }
  ];
}