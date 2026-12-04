import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  ChangeDetectorRef,
  afterNextRender,
  ViewChild,
  ElementRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NewsEventSectionComponent } from '../../components/news-event-section/news-event-section.component';
import { NewsletterSectionComponent } from '../../components/newsletter-section/newsletter-section.component';

interface CampusEvent {
  title: string;
  category: string;
  description: string;
  image: string; 
}

interface EventVideo {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  videoUrl: string;
}

@Component({
  selector: 'app-life-at-mu',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    NewsEventSectionComponent,NewsletterSectionComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './life-at-mu.component.html',
  styleUrl: './life-at-mu.component.css'
})
export class LifeAtMuComponent {

 showSlider = false;

  constructor(private cdr: ChangeDetectorRef) {
    afterNextRender(() => {
      this.showSlider = true;
      this.cdr.detectChanges();
    });
  }

  @ViewChild('campusSwiper')
  campusSwiper!: ElementRef;

  prevSlide(): void {
    this.campusSwiper?.nativeElement?.swiper?.slidePrev();
  }

  nextSlide(): void {
    this.campusSwiper?.nativeElement?.swiper?.slideNext();
  }
  // ==============================
  // CAMPUS IMAGES
  // ==============================

  heroImage = '';

  introImage = '';

  brigadeImage = '';

  clubsImage = '';

  hostelImage = '';

  messImage = '';

  sportsImage = '';


  // ==============================
  // CAMPUS CELEBRATIONS VIDEOS
  // ==============================

  celebrationVideos: EventVideo[] = [
    {
      title: 'Spandan',
      subtitle: 'The Ultimate Celebration of Youth and Spirit',
      description:
        'A vibrant techno-cultural celebration of creativity, music, performances and student talent.',
      image: '',
      videoUrl: 'https://meu.edu.in/wp-content/uploads/2024/11/spandan-final-edited-reel-mp4-01_iQl5JtkX02-vmake.mp4'
    },
    {
      title: 'Maharaas',
      subtitle: 'Let the Dhol Beats Take Over',
      description:
        'Experience the colours, music and energy of the traditional Garba and Dandiya celebration.',
      image: '',
      videoUrl: 'https://meu.edu.in/wp-content/uploads/2024/11/CAMPUS-KHABAR-MAHARAAS-01.mp4'
    },
    {
      title: 'Rivalry',
      subtitle: 'Game Face On',
      description:
        'A celebration of sportsmanship, teamwork and competitive spirit across the university.',
      image: '',
      videoUrl: 'https://meu.edu.in/wp-content/uploads/2024/11/VID_20241129130952.mp4'
    },
    {
      title: 'Freshers',
      subtitle: 'New Faces. New Friends. New Beginnings.',
      description:
        'A warm welcome to new students with music, dance, fun activities and unforgettable memories.',
      image: '',
      videoUrl: 'https://meu.edu.in/wp-content/uploads/2024/11/VID-20241002-WA0052-online-video-cutter.com_.mp4'
    }
  ];

  

  // ==============================
  // EXPLORE CAMPUS LIFE SLIDER
  // ==============================

  campusEvents: CampusEvent[] = [
    {
      title: 'Placement Drive',
      category: 'CAREER OPPORTUNITIES',
      description:
        'Connecting students with recruiters and industry leaders.',
      image: 'assets/img/campus.jpg', 
    },
    {
      title: 'Spandan',
      category: 'CULTURAL FESTIVAL',
      description:
        'A grand celebration of culture, creativity and talent.',
      image: 'assets/img/campus2.jpg', 
    },
    {
      title: 'Rivalry',
      category: 'SPORTS EVENT',
      description:
        'Bringing students together through sports and teamwork.',
      image: 'assets/img/campus3.jpg', 
    },
    {
      title: 'Maharaas',
      category: 'GARBA CELEBRATION',
      description:
        'A colourful celebration of tradition, music and dance.',
      image: 'assets/img/campus4.jpg', 
    },
    {
      title: 'Maharaas',
      category: 'GARBA CELEBRATION',
      description:
        'A colourful celebration of tradition, music and dance.',
      image: 'assets/img/campus5.jpg', 
    },
    {
      title: 'Maharaas',
      category: 'GARBA CELEBRATION',
      description:
        'A colourful celebration of tradition, music and dance.',
      image: 'assets/img/campus6.jpg', 
    }
  ];


  // ==============================
  // TRACK BY FUNCTIONS
  // ==============================

  trackCampusEvent(index: number, event: CampusEvent): string {
    return event.title;
  }

  trackCelebration(index: number, event: EventVideo): string {
    return event.title;
  }

}
