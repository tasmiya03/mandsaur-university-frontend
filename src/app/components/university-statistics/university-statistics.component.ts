
import {
  Component,
  AfterViewInit,
  ElementRef,
  OnDestroy
} from '@angular/core';
import { CommonModule } from '@angular/common';
// import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-university-statistics',
  standalone: true, 
  imports: [CommonModule],
  templateUrl: './university-statistics.component.html',
  styleUrl: './university-statistics.component.css'
})
export class UniversityStatisticsComponent implements AfterViewInit, OnDestroy {

  private observer?: IntersectionObserver;
  private hasAnimated = false;

  constructor(private elementRef: ElementRef) {}

  ngAfterViewInit(): void {
    // Wait until the browser has completed the current render.
    requestAnimationFrame(() => {
      const statsSection =
        this.elementRef.nativeElement.querySelector('.mu-about');

      if (!statsSection) {
        console.error('Statistics section not found!');
        return;
      }

      // Check whether the section is already visible.
      const rect = statsSection.getBoundingClientRect();

      if (rect.top < window.innerHeight && rect.bottom > 0) {
        this.startCountersOnce();
        return;
      }

      this.observer = new IntersectionObserver(
        (entries) => {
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
    if (this.hasAnimated) return;

    this.hasAnimated = true;
    this.observer?.disconnect();
    this.startCounters();
  }

  startCounters(): void {
    const counters: NodeListOf<HTMLElement> =
      this.elementRef.nativeElement.querySelectorAll('.counter');

    counters.forEach((counter) => {
      const target = Number(counter.getAttribute('data-target'));

      if (!Number.isFinite(target)) return;

      const duration = 2000;
      const startTime = performance.now();

      const updateCounter = (currentTime: number) => {
        const progress = Math.min(
          (currentTime - startTime) / duration,
          1
        );

        const easedProgress = 1 - Math.pow(1 - progress, 4);

        const currentValue = Math.floor(easedProgress * target);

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

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }



  campusFeatures = [
    {
      title: 'Modern Learning Spaces',
      description: 'Smart classrooms and learning environments designed to support academic growth.',
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80'
    },
    {
      title: 'Campus & Hostel Life',
      description: 'A welcoming campus community with separate hostel facilities for students.',
      image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=80'
    },
    {
      title: 'Sports & Recreation',
      description: 'Indoor and outdoor sports facilities that encourage fitness and teamwork.',
      image: 'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=900&q=80'
    }
  ];

  news = [
    {
      category: 'Campus News',
      title: 'Mandsaur University celebrates student achievements and campus milestones.',
      date: 'Latest Updates',
      image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=80',
      link: 'https://meu.edu.in/'
    },
    {
      category: 'Sports',
      title: 'Mandsaur University sports achievements and inter-university participation.',
      date: 'University News',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=900&q=80',
      link: 'https://meu.edu.in/'
    },
    {
      category: 'Research & Innovation',
      title: 'Discover research, academic collaborations and innovation at MU.',
      date: 'Research',
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=80',
      link: 'https://meu.edu.in/'
    }
  ];

  recruiters = [
    'Amazon',
    'Accenture',
    'Sun Pharma',
    'Wipro',
    'Microsoft',
    'IBM',
    'Capgemini',
    'HSBC'
  ];


}
