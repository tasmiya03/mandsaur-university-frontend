import { Component } from '@angular/core'; 

@Component({
  selector: 'app-iicmu-banner',
  standalone: true,
  imports: [],
  templateUrl: './iicmu-banner.component.html',
  styleUrls: ['./iicmu-banner.component.css', '../iicmu/iicmu.component.css']
})
export class IicmuBannerComponent {  

  go(event: Event, id: string): void {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}