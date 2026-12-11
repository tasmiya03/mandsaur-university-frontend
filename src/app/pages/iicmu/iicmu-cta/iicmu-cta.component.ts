import { Component } from '@angular/core';

@Component({
  selector: 'app-iicmu-cta',
  standalone: true,
  templateUrl: './iicmu-cta.component.html',
  styleUrls: ['./iicmu-cta.component.css', '../iicmu/iicmu.component.css']
})
export class IicmuCtaComponent {
  go(event: Event): void {
    event.preventDefault();
    document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' });
  }
}