import {
  Component,
  afterNextRender,
  CUSTOM_ELEMENTS_SCHEMA
} from '@angular/core';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about-intro',
   standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './about-intro.component.html',
  styleUrl: './about-intro.component.css'
})
export class AboutIntroComponent {
  applyUrl = '#';


  showSlider = false; 

  constructor() {
    afterNextRender(() => {
      this.showSlider = true;
    });
  }

  aboutImages = [
    {
      src: 'assets/img/about2.jpg',
      alt: 'Mandsaur University Campus',
      label: 'Academic Excellence'
    },
    {
      src: 'assets/img/about3.jpg',
      alt: 'University Students',
      label: 'Student Life'
    },
    {
      src: 'assets/img/about4.jpg',
      alt: 'University Campus Activities',
      label: 'Beyond Classrooms'
    },
     
  ];
}
