import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ADMISSION } from '../shared/admission.config';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-adm-faq',
   standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './adm-faq.component.html',
  styleUrl: './adm-faq.component.css'
})
export class AdmFaqComponent {
open = 0;   
 faqs = [
  { q: 'How do I apply?', a: 'Fill the Mandsaur University registration form, available online and offline. The application fee is ' + ADMISSION.applicationFee + '.' },
  { q: 'Is there an entrance exam?', a: 'The university does not hold a separate entrance exam. Programmes such as Ayurveda and Nursing use national or state-level exams. See the Eligibility & Entrance Exams page for details.' },
  { q: 'What happens after seat allotment?', a: 'Allotted candidates receive an allotment letter. Submit original documents for verification and pay the prescribed admission fee within the deadline to confirm your seat.' },
  { q: 'Where can I find fees and scholarships?', a: 'Fee schedules and scholarship details are on the Fees and Scholarships & Financial Aid pages of the Admissions menu.' }
];

  toggle(i: number): void { this.open = this.open === i ? -1 : i; }
}
