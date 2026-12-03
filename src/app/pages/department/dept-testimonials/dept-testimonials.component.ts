import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface Testimonial {
  quote: string;
  name: string;
  course: string;
  photo?: string;
}

@Component({
  selector: 'app-dept-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dept-testimonials.component.html',
  styleUrls: ['./dept-testimonials.component.css']
})
export class DeptTestimonialsComponent {

  current = 1;

  testimonials: Testimonial[] = [
    {
      quote: 'Student testimonial to be supplied by the department.',
      name: 'Sneha Solanki',
      course: 'BCA · 2024'
    },
    {
      quote: 'Student testimonial to be supplied by the department.',
      name: 'Jayant Jat',
      course: 'MCA · 2023'
    },
    {
      quote: 'Student testimonial to be supplied by the department.',
      name: 'Sneha Solanki',
      course: 'BCA · 2022'
    },
    {
      quote: 'Student testimonial to be supplied by the department.',
      name: 'Soumya Dungarwal',
      course: 'MBA · 2024'
    },
    {
      quote: 'Student testimonial to be supplied by the department.',
      name: 'Vishakha Parmar',
      course: 'B.Tech · 2023'
    }
  ];

  get visibleTestimonials(): Testimonial[] {
    return this.testimonials.slice(0, 3);
  }

  next(): void {
    const first = this.testimonials.shift();

    if (first) {
      this.testimonials.push(first);
    }

    this.current = this.current >= this.testimonials.length
      ? 1
      : this.current + 1;
  }

  prev(): void {
    const last = this.testimonials.pop();

    if (last) {
      this.testimonials.unshift(last);
    }

    this.current = this.current <= 1
      ? this.testimonials.length
      : this.current - 1;
  }

  pad(value: number): string {
    return String(value).padStart(2, '0');
  }

  initials(name: string): string {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .slice(0, 2)
      .join('')
      .toUpperCase();
  }
}