import { Component } from '@angular/core';

@Component({
  selector: 'app-swayam-cta',
  standalone: true,
  templateUrl: './swayam-cta.component.html',
  styleUrls: ['./swayam-cta.component.css', '../swayam/swayam.component.css']
})
export class SwayamCtaComponent {
  enrolUrl = 'https://onlinecourses.nptel.ac.in/';
}