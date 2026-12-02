import { Component } from '@angular/core';
import {CommonModule} from '@angular/common'
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-newsletter-section',
  imports: [FormsModule, CommonModule],
  templateUrl: './newsletter-section.component.html',
  styleUrl: './newsletter-section.component.css'
})
export class NewsletterSectionComponent {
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
