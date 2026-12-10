import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-scholarship-cta',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './scholarship-cta.component.html',
  styleUrls: ['../scholarships-aids/scholarships-aids.component.css', './scholarship-cta.component.css']
})
export class ScholarshipCtaComponent {
  @Input() image = 'assets/img/scholarships/cta-bg.jpg';   
  applyUrl = '/admission/application-form';
  overlay = 'linear-gradient(135deg, rgba(143,16,27,.94), rgba(184,40,58,.9))';

  get background(): string {
    return `${this.overlay}, url('${this.image}')`;
  }
}