
import {
  Component,
  afterNextRender,
  ViewChild,
  ElementRef,
   CUSTOM_ELEMENTS_SCHEMA
} from '@angular/core';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-students-testimonials',
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './students-testimonials.component.html',
  styleUrl: './students-testimonials.component.css'
})
export class StudentsTestimonialsComponent {

  showSlider = false;

  @ViewChild('testimonialSlider')
  testimonialSlider!: ElementRef;
 

constructor() {
  afterNextRender(() => {
    setTimeout(() => {
      this.showSlider = true;
    }, 0);
  });
}

  prevStory(): void {
    this.testimonialSlider?.nativeElement.swiper?.slidePrev();
  }

  nextStory(): void {
    this.testimonialSlider?.nativeElement.swiper?.slideNext();
  }

  studentStories = [
    {
      name: 'Rahman Mansuri',
      course: 'BCA · Batch 2025–26',
      company: 'TCS',
      role: 'Trainee',
      initials: 'RM',
      quote: 'My journey throughout the BCA program has been filled with learning, growth, and opportunities to enhance my technical and professional skills. Practical exposure and placement preparation activities helped boost my confidence.'
    },
    {
      name: 'Pragya Nigam',
      course: 'B. Pharma · Batch 2025–26',
      company: 'Alembic Pharmaceuticals Ltd.',
      role: 'Placed at',
      initials: 'PN',
      quote: 'The comprehensive curriculum, practical laboratory sessions, and continuous guidance from faculty members helped me develop a strong foundation in pharmaceutical sciences.'
    },
    {
      name: 'Sneha Solanki',
      course: 'D. Pharm · Batch 2025–26',
      company: 'Alembic Pharmaceuticals Ltd.',
      role: 'Placed at',
      initials: 'SS',
      quote: 'The constant support of faculty members and hands-on laboratory experience helped strengthen my technical skills and confidence.'
    },
    {
      name: 'Priyanshi Patidar',
      course: 'B. Pharma · Batch 2025–26',
      company: 'Annova Solutions',
      role: 'Trainee Coder',
      initials: 'PP',
      quote: 'Practical exposure through laboratory sessions and skill-development initiatives played an important role in shaping my career aspirations.'
    },
    {
      name: 'Jayant Jat',
      course: 'B. Pharma · Batch 2025–26',
      company: 'Cipla Ltd.',
      role: 'Trainee',
      initials: 'JJ',
      quote: 'The blend of theoretical knowledge and practical training helped me enhance my technical skills and prepare for the pharmaceutical sector.'
    },
    {
      name: 'Soumya Dungarwal',
      course: 'BBA · Batch 2025–26',
      company: 'Glowlogics Solutions Private Limited',
      role: 'Inside Sales Representative',
      initials: 'SD',
      quote: 'Practical learning, industry-oriented projects, workshops, and continuous guidance helped me develop business understanding and professional skills.'
    }
  ];

}
