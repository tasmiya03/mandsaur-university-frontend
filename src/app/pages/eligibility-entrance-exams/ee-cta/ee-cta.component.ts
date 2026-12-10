import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-ee-cta',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './ee-cta.component.html',
  styleUrls: ['../eligibility-entrance-exams/eligibility-entrance-exams.component.css','./ee-cta.component.css']
})
export class EeCtaComponent {}