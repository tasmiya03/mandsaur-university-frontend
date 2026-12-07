
import {
  AfterViewInit,
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  ElementRef,
  OnDestroy,
  Inject,
  PLATFORM_ID,
  ChangeDetectorRef,
  afterNextRender,  
  QueryList,
  ViewChildren,
  inject
} from '@angular/core';import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import {CommonModule,isPlatformBrowser} from '@angular/common';
import { NewsletterSectionComponent } from '../../components/newsletter-section/newsletter-section.component';

@Component({
  selector: 'app-alumni',
  standalone: true,
  imports: [CommonModule, NewsletterSectionComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './alumni.component.html',
  styleUrls: ['./alumni.component.css']
})
export class AlumniComponent implements AfterViewInit, OnDestroy {

  showSlider = false;

  private isBrowser: boolean;

  constructor(
    private elementRef: ElementRef,
    @Inject(PLATFORM_ID) private platformId: object,
    private cdr: ChangeDetectorRef
  ) {

    this.isBrowser = isPlatformBrowser(this.platformId);

    // Initialize slider only in browser after rendering
    afterNextRender(() => {
      if (this.isBrowser) {
        this.showSlider = true;
        this.cdr.detectChanges();
      }
    });
  }

  /* ---------- Hero Slider ---------- */

  heroImages: string[] = [
    'assets/img/alumni.jpg',
    'assets/img/alumni2.jpg',
    'assets/img/alumni3.jpeg',
    'assets/img/alumni4.jpeg'
  ];

  heroImage = 'https://meu.edu.in/wp-content/uploads/2024/06/4-1.jpg';

  /* ---------- Contact ---------- */

  alumniEmail = 'alumni@meu.edu.in';

  registerLink = '#register';

  /* ---------- Statistics ---------- */

  stats = [
    {
      target: 12000,
      title: 'Alumni worldwide',
      text: 'Graduates connected across local and international communities.'
    },
    {
      target: 35,
      title: 'Countries represented',
      text: 'A growing network of alumni studying, working, and leading around the world.'
    },
    {
      target: 800,
      title: 'Career mentors',
      text: 'Experienced alumni who support students through advice, talks, and mentoring.'
    },
    {
      target: 120,
      title: 'Annual alumni activities',
      text: 'From reunions and talks to networking sessions and career events.'
    }
  ];

  /* ---------- Featured Alumni ---------- */

  featured = {
    name: 'Mr. Punit Kumar Singh',

    batch: 'Mechanical Engineering · Batch of 2006',

    role: 'Autoliv, Germany',

    image: 'https://meu.edu.in/wp-content/uploads/2024/06/Punit-Kumar-2006-AutoLiv-Germany-1.jpg',

    quote: 'The college is just like a family, with the opportunity of building lifelong friendships with people from different cultures and histories.',

    paragraphs: [
      'Mr. Punit Kumar Singh is an Alumnus of the Mechanical Engineering Department from the 2006 pass out batch. He shares that Mandsaur University helped him create a strong foundation academically and this made his dream of working in the world’s renowned automotive industries come true.',

      'Mr. Punit has contributed his services in the leading Automotive and Aerospace Industry such as Mercedes Benz, General Motors and MBTS GmbH, Germany at the leadership position, and is currently working for Autoliv, Germany. He has vast experience in research and development and earned three patents to his credit.'
    ]
  };

  /* ---------- Benefits ---------- */

  benefits = [
    {
      icon: 'bi-people',
      title: 'Stay Connected',
      text: 'Maintain alumni relations among the passed out students of MU and build a strong alumni connection.'
    },
    {
      icon: 'bi-megaphone',
      title: 'Know the Happenings',
      text: 'Alumni as well as present students get information and happenings about their college in one place.'
    },
    {
      icon: 'bi-diagram-3',
      title: 'Build a Better Network',
      text: 'A platform to establish a better network leading to the growth and development of our institute.'
    }
  ];

  /* ---------- Counter Animation ---------- */

  private observer?: IntersectionObserver;

  private hasAnimated = false;

  ngAfterViewInit(): void {

    // Prevent server-side execution
    if (!this.isBrowser) {
      return;
    }

    // Wait until the browser has rendered the HTML
    requestAnimationFrame(() => {

      const statsSection: HTMLElement | null =
        this.elementRef.nativeElement.querySelector('.mu-about');

      if (!statsSection) {
        console.error('Statistics section .mu-about not found!');
        return;
      }

      // Check if section is already visible
      const rect = statsSection.getBoundingClientRect();

      if (rect.top < window.innerHeight && rect.bottom > 0) {
        this.startCountersOnce();
        return;
      }

      // Observe section when it enters viewport
      this.observer = new IntersectionObserver(
        (entries: IntersectionObserverEntry[]) => {

          if (entries.some(entry => entry.isIntersecting)) {
            this.startCountersOnce();
          }

        },
        {
          threshold: 0.1
        }
      );

      this.observer.observe(statsSection);

    });
  }

  private startCountersOnce(): void {

    if (this.hasAnimated) {
      return;
    }

    this.hasAnimated = true;

    this.observer?.disconnect();

    this.startCounters();
  }

  startCounters(): void {

    if (!this.isBrowser) {
      return;
    }

    const counters: NodeListOf<HTMLElement> =
      this.elementRef.nativeElement.querySelectorAll('.counter');

    if (!counters.length) {
      console.error('No .counter elements found in HTML!');
      return;
    }

    counters.forEach((counter: HTMLElement) => {

      const target = Number(
        counter.getAttribute('data-target')
      );

      if (!Number.isFinite(target)) {
        return;
      }

      const duration = 2000;

      const startTime = performance.now();

      const updateCounter = (currentTime: number): void => {

        const progress = Math.min(
          (currentTime - startTime) / duration,
          1
        );

        const easedProgress = 1 - Math.pow(
          1 - progress,
          4
        );

        const currentValue = Math.floor(
          easedProgress * target
        );

        counter.textContent = currentValue.toLocaleString('en-IN');

        if (progress < 1) {

          requestAnimationFrame(updateCounter);

        } else {

          counter.textContent = target.toLocaleString('en-IN');

        }
      };

      requestAnimationFrame(updateCounter);

    });
  }

  /* ---------- Cleanup ---------- */

  ngOnDestroy(): void {

    this.observer?.disconnect();

  }


    /* ---------- Alumni meet videos ---------- */

      /* ---------- Alumni meet video ---------- */
  private sanitizer = inject(DomSanitizer);

  videoId = 'RHs9bDs3QVo';
  videoTitle = 'Highlights of Alumni Meet at Mandsaur University';

  videoUrl: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    `https://www.youtube.com/embed/RHs9bDs3QVo?controls=1&rel=0&playsinline=0&cc_load_policy=0&autoplay=0&enablejsapi=1&origin=https%3A%2F%2Fmeu.edu.in&widgetid=1&forigin=https%3A%2F%2Fmeu.edu.in%2Fmu-alumni-association%2F&aoriginsup=1&gporigin=https%3A%2F%2Fmeu.edu.in%2Fph-d-entrance-exam%2F&vf=1`
  ); 
}
