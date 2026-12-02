import {
  Component,
  EventEmitter,
  Output,
  OnInit,
  OnDestroy,
  Inject,
  PLATFORM_ID
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Subscription, timer } from 'rxjs';

@Component({
  selector: 'app-top-bar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './top-bar.component.html',
  styleUrl: './top-bar.component.css'
})
export class TopBarComponent implements OnInit, OnDestroy {

  newsList: { title: string }[] = [
    { title: 'Mandsaur University clinches two bronze medals in Woodball All India Inter-University Tournament' },
    { title: 'Admissions open for 2027 session' },
    { title: 'New notification regarding examination schedule' }
  ];

  currentIndex = 0;
  currentNews = this.newsList[0];
  private sub?: Subscription;

  @Output() themeToggle = new EventEmitter<void>();
  @Output() searchToggle = new EventEmitter<void>();
  darkMode = false;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit() {
    // Timer sirf browser me chalega (SSR safe)
    if (isPlatformBrowser(this.platformId)) {
      this.sub = timer(60000, 60000).subscribe(() => {
        this.currentIndex = (this.currentIndex + 1) % this.newsList.length;
        this.currentNews = this.newsList[this.currentIndex];
      });
    }
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }

  toggleTheme() {
    this.darkMode = !this.darkMode;
    this.themeToggle.emit();
  }
}