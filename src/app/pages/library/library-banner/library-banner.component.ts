import { Component, Input, OnDestroy, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common'; 

export interface BannerSlide { image: string; alt: string; }

@Component({
  selector: 'app-library-banner',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './library-banner.component.html',
  styleUrls: ['../library/library.component.css', './library-banner.component.css']
})
export class LibraryBannerComponent implements OnInit, OnDestroy {
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  // TODO: live page ke slider images
  @Input() slides: BannerSlide[] = [
    { image: 'assets/img/library/library.jpg', alt: 'Mandsaur University Central Library reading hall' },
    { image: 'assets/img/library/library2.jpg', alt: 'Central Library reference section' },
    { image: 'assets/img/library/library3.jpg', alt: 'Central Library e-knowledge center' },
    { image: 'assets/img/library/library4.jpg', alt: 'Central Library e-knowledge center' }
  ];

  index = 0;
  private timer?: ReturnType<typeof setInterval>;

  ngOnInit(): void { this.play(); }
  ngOnDestroy(): void { this.pause(); }

  go(i: number): void { this.index = (i + this.slides.length) % this.slides.length; }
  next(): void { this.go(this.index + 1); }
  prev(): void { this.go(this.index - 1); }

  play(): void {
    if (!this.isBrowser || this.slides.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.pause();
    this.timer = setInterval(() => this.next(), 5000);
  }

  pause(): void {
    if (this.timer) { clearInterval(this.timer); this.timer = undefined; }
  }
}