 import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  HostListener,
  afterNextRender
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-news-detail',
  standalone: true, // NgModule use karte ho to ise aur imports ko hata kar module me declare karo
  imports: [CommonModule, FormsModule, RouterLink],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './news-detail.component.html',
  styleUrls: ['./news-detail.component.css']
})
export class NewsDetailComponent {
  post = {
    categories: ['Latest News', 'Latest Update'],
    title: 'Anti-Ragging Day/Week',
    author: 'WebSupport',
    date: 'August 27, 2026',
    cover: 'assets/img/news.jpg',
    about:
      'The week was observed to sensitize students against the menace of ragging and to promote a safe, respectful, and inclusive campus environment. As part of the week-long celebration, several engaging activities were organized for the students.',
    pledge:
      'The week concluded with a Pledge Ceremony, where students took a collective pledge to maintain a ragging-free campus and to report any such incidents promptly.',
    quote: 'Maintain a ragging-free campus, and report any such incident promptly.',
    tags: ['Anti-Ragging', 'Student Welfare', 'Campus Life'],
    helpEmail: 'anti.ragging@meu.edu.in',
    helpline: '1800-180-5522'
  };

  activities = [
    { title: 'Nukkad Natak', text: 'A street play by the 1st year students, effectively conveying the negative consequences of ragging and encouraging students to speak up against it.' },
    { title: 'Poster Making Competition', text: 'Students creatively expressed anti-ragging messages.' },
    { title: 'Awareness Sessions', text: 'Carried out across the campus to keep students informed about the legal provisions in place.' },
    { title: 'Pledge Ceremony', text: 'The week concluded with students taking a collective pledge.' }
  ];

  gallery: string[] = Array.from({ length: 12 }, (_, i) => `assets/img/news${i + 2}.jpg`);
  readonly previewCount = 5;
  get preview(): string[] { return this.gallery.slice(0, this.previewCount); }
  get hiddenCount(): number { return this.gallery.length - this.previewCount; }

  prev = { title: 'National Handloom Day Celebration', link: '/news/national-handloom-day-celebration' };
  next = { title: 'National Sports Day Celebration 2026', link: '/news/national-sports-day-celebration-2026' };

  showSlider = false;

  constructor() {
    afterNextRender(() => {
      this.showSlider = true;
    });
  }

  similar = [
    {
      title: 'National Start-up Day Celebration',
      author: 'WebSupport',
      date: 'January 18, 2025',
      image: '/assets/img/news.jpeg',
      link: '/news-detail'
    },
    {
      title: 'Two Day National Workshop on Yoga Practice and Meditation',
      author: 'WebSupport',
      date: 'November 19, 2024',
      image: '/assets/img/news14.jpeg',
      link: '/news-detail'
    },
    {
      title: 'Women in Healthcare & Education – Breaking Barriers, Building Futures',
      author: 'WebSupport',
      date: 'March 10, 2025',
      image: '/assets/img/news15.png',
      link: '/news-detail'
    }
  ];

  // Share
  share(network: 'facebook' | 'twitter' | 'linkedin' | 'whatsapp'): void {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(this.post.title);
    const map = {
      facebook: `https://www.facebook.com/sharer.php?u=${url}`,
      twitter: `https://twitter.com/share?url=${url}&text=${text}`,
      linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${url}&title=${text}`,
      whatsapp: `https://wa.me/?text=${text}%20${url}`
    };
    window.open(map[network], '_blank', 'noopener');
  }

  // Lightbox
  active: number | null = null;
  open(i: number) { this.active = i; }
  close() { this.active = null; }
  step(d: number) {
    if (this.active === null) { return; }
    this.active = (this.active + d + this.gallery.length) % this.gallery.length;
  }
  @HostListener('document:keydown', ['$event'])
  onKey(e: KeyboardEvent) {
    if (this.active === null) { return; }
    if (e.key === 'Escape') { this.close(); }
    if (e.key === 'ArrowLeft') { this.step(-1); }
    if (e.key === 'ArrowRight') { this.step(1); }
  }

  // Leave a reply
  reply = { comment: '', name: '', email: '', website: '', remember: false };
  sent = false;
  submit(f: NgForm) {
    if (f.invalid) { return; }
    // TODO: this.reply ko apni comments API par bhejo
    this.sent = true;
  }
}