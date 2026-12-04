
import {
  Component,
  afterNextRender,
  ViewChild,
  ElementRef,
  CUSTOM_ELEMENTS_SCHEMA
} from '@angular/core';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-students-placement-gallery',
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './students-placement-gallery.component.html',
  styleUrl: './students-placement-gallery.component.css'
})
export class StudentsPlacementGalleryComponent {

  showSlider = false;

  @ViewChild('achievementSlider')
  achievementSlider!: ElementRef;

constructor() {
  afterNextRender(() => {
    setTimeout(() => {
      this.showSlider = true;
    }, 0);
  });
}

placementImages = [
  'https://meu.edu.in/wp-content/uploads/2026/04/Placement-Posts-SM-post.jpg',
  'https://meu.edu.in/wp-content/uploads/2026/04/Placement-Posts-SM-post-02.jpg',
  'https://meu.edu.in/wp-content/uploads/2026/01/MU013026_Placement-Web-Banners-03.jpg',
  'https://meu.edu.in/wp-content/uploads/2026/04/Placement-Posts-SM-post.jpg',
  'https://meu.edu.in/wp-content/uploads/2026/04/Placement-Posts-SM-post-02.jpg',
  'https://meu.edu.in/wp-content/uploads/2026/01/MU013026_Placement-Web-Banners-03.jpg'
];

prevSlide(): void {
  this.achievementSlider?.nativeElement.swiper?.slidePrev();
}

nextSlide(): void {
  this.achievementSlider?.nativeElement.swiper?.slideNext();
}

}
