import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ADMISSION } from '../shared/admission.config';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-adm-hero',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './adm-hero.component.html',
  styleUrl: './adm-hero.component.css'
})
export class AdmHeroComponent {
   @Input() title = 'Admissions Procedure';
  @Input() subtitle = 'Everything you need before you apply to Mandsaur University.';
  @Input() page = '';            // breadcrumb ka last part, jaise 'Admission Procedure'
  @Input() showApply = true;

  cfg = ADMISSION;
}
