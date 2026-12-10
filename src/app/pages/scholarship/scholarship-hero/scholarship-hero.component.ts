import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-scholarship-hero',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './scholarship-hero.component.html',
  styleUrls: ['../scholarships-aids/scholarships-aids.component.css', './scholarship-hero.component.css']
})
export class ScholarshipHeroComponent {
  @Input() image = 'assets/img/Scholarship-aid.jpeg';   
  @Input() bannerImage = 'assets/img/Scholarship-aid.jpeg';  

  chips = ['Recognise achievement', 'Reward merit', 'Support determined students'];
  overlay = 'linear-gradient(135deg, rgba(128,30,42,.95), rgba(192,107,117,.8))';

  get background(): string {
    return `${this.overlay}, url('${this.bannerImage}')`;
  }
}