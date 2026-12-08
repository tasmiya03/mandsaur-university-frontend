import {
  Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, ViewChild, afterNextRender
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-courses-section',
  standalone: true,
  imports: [CommonModule, RouterLink],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './courses-section.component.html',
  styleUrl: './courses-section.component.css'
})
export class CoursesSectionComponent {
     showSlider = false;
  fallbackImage = 'assets/img/programmes/default.jpg';

  // Swiper element *ngIf ke baad banta hai, isliye setter se init karte hain
  @ViewChild('swiperEl') set swiperEl(ref: ElementRef | undefined) {
    if (ref) this.initSwiper(ref.nativeElement);
  }


programmes = [
  {
    title: 'Faculty of Engineering & Technology',
    description: 'Computer Science, Electrical and Mechanical engineering from Diploma to PhD, with robotics, AI and EV specialisations.',
    image: 'assets/img/courses/course.jpeg',
    link: '/department'
  },

  {
    title: 'Faculty of Computer Science & Application',
    description: 'BCA, BCA (Cloud Computing), BCA (Cyber Security & System Administration), MCA and PhD.',
    image: 'assets/img/courses/course2.jpeg',
    link: '/department'
  },

  {
    title: 'Faculty of Business Administration & Commerce',
    description: 'Build management, finance and entrepreneurial skills for a changing business world.',
    image: 'assets/img/courses/course3.jpeg',
    link: '/department'
  },

  {
    title: 'Faculty of Life Sciences',
    description: 'B.Sc, M.Sc (Biotechnology, Microbiology) and PhD in the science shaping tomorrow.',
    image: 'assets/img/courses/course4.jpeg',
    link: '/department'
  },

  {
    title: 'Faculty of Agriculture Sciences',
    description: 'Study modern farming, crop science and sustainable agriculture practices.',
    image: 'assets/img/courses/course5.jpeg',
    link: '/department'
  },

  {
    title: 'Mandsaur Institute of Pharmacy',
    description: 'B.Pharm programme with practical learning, labs and industry exposure.',
    image: 'assets/img/courses/course6.jpeg',
    link: '/department'
  },

  {
    title: 'BR Nahata College of Pharmacy',
    description: 'D.Pharm, B.Pharm, Pharm.D, M.Pharm (Pharmaceutics, Quality Assurance) and PhD in Pharmaceutical Sciences.',
    image: 'assets/img/courses/course7.jpeg',
    link: '/department'
  },

  {
    title: 'Faculty of Nursing',
    description: 'Train for patient care and healthcare careers with practical clinical exposure.',
    image: 'assets/img/courses/course8.jpeg',
    link: '/department'
  },

  {
    title: 'Faculty of Education',
    description: 'Prepare to become a confident teacher and a future leader in education.',
    image: 'assets/img/courses/course9.jpeg',
    link: '/department'
  },

  {
    title: 'Mandsaur Institute of Physical Education',
    description: 'Build careers in sports, fitness, coaching and physical education.',
    image: 'assets/img/courses/course10.jpeg',
    link: '/department'
  },

  {
    title: 'Faculty of Journalism & Mass Communication',
    description: 'Tell stories that matter across media, communication and digital platforms.',
    image: 'assets/img/courses/course11.jpeg',
    link: '/department'
  },

  {
    title: 'Department of English & Communication Skills',
    description: 'Strengthen language, communication and professional skills for every career.',
    image: 'assets/img/courses/course12.jpeg',
    link: '/department'
  },

  {
    title: 'Faculty of Fashion Design',
    description: 'BA Fashion Design with studio classes, workshops, fashion shows and internships.',
    image: 'assets/img/courses/course13.jpeg',
    link: '/department'
  },

  {
    title: 'Faculty of Library & Information Sciences',
    description: 'B.Lib.Sc, M.Lib.Sc and PhD to organise and share knowledge in the digital age.',
    image: 'assets/img/courses/course14.jpeg',
    link: '/department'
  },

  {
    title: 'MIAER',
    description: 'BAMS (4.5 years) and PhD in Ayurved, blending traditional medicine with modern learning.',
    image: 'assets/img/courses/course15.jpeg',
    link: '/department'
  }
];

  constructor() {
    afterNextRender(() => {
      this.showSlider = true;
    });
  }

  private initSwiper(el: any) {
    if (el.swiper) return;   // dobara init na ho
    Object.assign(el, {
      slidesPerView: 1.1,
      spaceBetween: 20,
      loop: true,
      speed: 700,
      grabCursor: true,
      navigation: true,
      pagination: false,
      autoplay: { delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true },
      breakpoints: {
        576: { slidesPerView: 2, spaceBetween: 20 },
        992: { slidesPerView: 3, spaceBetween: 24 }
      }
    });
    el.initialize();
  }

  onImgError(e: Event) {
    (e.target as HTMLImageElement).src = this.fallbackImage;
  }

}
