import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-chancellor-cta',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './chancellor-cta.component.html',
  styleUrls: ['../chancellor/chancellor.component.css', './chancellor-cta.component.css']
})
export class ChancellorCtaComponent {
  @Input() image = 'assets/img/cta.webp'; 
  applyUrl = '/admission/application-form';
  overlay = 'linear-gradient(135deg, rgba(143,16,27,.93), rgba(184,40,58,.88))';

  get background(): string {
    return `${this.overlay}, url('${this.image}')`;
  }
}