import { Component, Input } from '@angular/core'; 

@Component({
  selector: 'app-chancellor-banner',
  standalone: true,
  imports: [],
  templateUrl: './chancellor-banner.component.html',
  styleUrls: ['../chancellor/chancellor.component.css', './chancellor-banner.component.css']
})
export class ChancellorBannerComponent {
  @Input() image = 'assets/img/library/library4.jpg'; 
  overlay = 'linear-gradient(135deg, rgba(128, 30, 41, 0.76), rgba(192, 107, 117, 0.74))';

  get background(): string {
    return `${this.overlay}, url('${this.image}')`;
  }
}