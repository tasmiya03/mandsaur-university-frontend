import {
  Component,
  afterNextRender,
  CUSTOM_ELEMENTS_SCHEMA
} from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-news-event-section',
   standalone: true,
  imports: [CommonModule, FormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './news-event-section.component.html',
  styleUrl: './news-event-section.component.css'
})
export class NewsEventSectionComponent {

  showSlider = false;

  constructor() {
    afterNextRender(() => {
      this.showSlider = true;
    });
  }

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

    email = '';
  status: 'idle' | 'success' | 'error' = 'idle';

  subscribe(event: Event): void {
    event.preventDefault();
    if (!this.email || !/^\S+@\S+\.\S+$/.test(this.email)) {
      this.status = 'error';
      return;
    }
    // TODO: connect to your newsletter API here
    console.log('Subscribe:', this.email);
    this.status = 'success';
    this.email = '';
  }
}
