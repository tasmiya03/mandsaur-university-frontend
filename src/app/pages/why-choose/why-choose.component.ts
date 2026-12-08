import {
  AfterViewInit, Component, ElementRef, OnDestroy, PLATFORM_ID,
  QueryList, ViewChildren, inject
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NewsletterSectionComponent } from '../../components/newsletter-section/newsletter-section.component';
@Component({
  selector: 'app-why-choose',
  standalone: true,
  imports: [CommonModule,NewsletterSectionComponent,RouterLink],
  templateUrl: './why-choose.component.html',
  styleUrls: ['./why-choose.component.css']
})
export class WhyChooseComponent implements AfterViewInit, OnDestroy {
  applyUrl = '/admission/application-form';   // purana applyUrl = '#' hata do

  img = {
    banner: 'assets/img/banner5.jpg',
    campus: 'assets/img/about.jpg',
    students: 'assets/img/about2.jpg',
    statsBg: 'assets/img/why/stats-bg.jpg',
    cta: 'assets/img/cta.webp'
  }; 

  stats = [
    { target: 32,    label: 'Years of legacy in educational sector' },
    { target: 50,    label: 'PhD Faculties' },
    { target: 400,   label: 'Faculty Network' },
    { target: 100,   label: 'Modern Labs' },
    { target: 3,     label: 'Own Publishing Research Journals' },
    { target: 18,    label: 'Books Published by Faculty' },
    { target: 12,    label: 'Patents Filed' },
    { target: 15000, label: 'Alumni Network' },
    { target: 1500,  label: 'Published Research Papers' },
    { target: 10,    label: 'Live Industry Consultancies' }
  ];

  recognitions = [
    'Active Member of AIU',
    'Various Functional MOU with Industries',
    'Tie-Up with Various Industries for Placements'
  ];

features = [
  {
    no: '01',
    title: 'Research Excellence',
    image: 'assets/img/why_choose.jpeg',
    text: '1500+ research papers, patents, journals, and faculty-authored books contributing to innovation.'
  },
  {
    no: '02',
    title: 'Industry Collaboration',
    image: 'assets/img/why_choose2.jpeg',
    text: 'Strong MoUs, live consultancy projects, and placement tie-ups with industries.'
  },
  {
    no: '03',
    title: 'World-Class Infrastructure',
   image: 'assets/img/why_choose3.jpg',
    text: '100+ modern laboratories and a highly qualified faculty network supporting quality education.'
  }
];

  intro = [
    '50+ PhD Faculties and a 400+ Faculty Network',
    '100+ Modern Labs and 1500+ Published Research Papers',
    'Tie-Up with Various Industries for Placements'
  ];

  bg(overlay: string, url: string): string {
    return `${overlay}, url('${url}')`;
  }

  /* ---------- Counter ---------- */
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  @ViewChildren('counterEl') counterEls!: QueryList<ElementRef<HTMLElement>>;

  private started = new WeakSet<HTMLElement>();
  private io?: IntersectionObserver;
  private rafs: number[] = [];
  private check = (): void => this.startVisible();

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;
    setTimeout(() => this.setup());
  }

  private setup(): void {
    const els: HTMLElement[] = this.counterEls
      .toArray()
      .map((r: ElementRef<HTMLElement>) => r.nativeElement);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el: HTMLElement) => {
        el.textContent = Number(el.dataset['target']).toLocaleString('en-US');
      });
      return;
    }

    if ('IntersectionObserver' in window) {
      this.io = new IntersectionObserver(
        (entries: IntersectionObserverEntry[]) => {
          entries.forEach((e: IntersectionObserverEntry) => {
            if (e.isIntersecting) this.begin(e.target as HTMLElement);
          });
        },
        { threshold: 0 }
      );
      els.forEach((el: HTMLElement) => this.io!.observe(el));
    }

    document.addEventListener('scroll', this.check, { passive: true, capture: true });
    window.addEventListener('resize', this.check);
    this.startVisible();
  }

  private startVisible(): void {
    this.counterEls.toArray().forEach((r: ElementRef<HTMLElement>) => {
      const el = r.nativeElement;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) this.begin(el);
    });
  }

  private begin(el: HTMLElement): void {
    if (this.started.has(el)) return;
    this.started.add(el);
    this.io?.unobserve(el);

    const target = Number(el.dataset['target']);
    const t0 = performance.now();

    const step = (now: number): void => {
      const p = Math.min((now - t0) / 1800, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString('en-US');
      if (p < 1) this.rafs.push(requestAnimationFrame(step));
    };
    this.rafs.push(requestAnimationFrame(step));
  }

  ngOnDestroy(): void {
    if (!this.isBrowser) return;
    this.io?.disconnect();
    document.removeEventListener('scroll', this.check, true);
    window.removeEventListener('resize', this.check);
    this.rafs.forEach((id: number) => cancelAnimationFrame(id));
  }
}