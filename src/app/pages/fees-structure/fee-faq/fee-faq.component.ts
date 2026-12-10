import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-fee-faq',
  standalone: true,
  imports: [NgFor],
  templateUrl: './fee-faq.component.html',
  styleUrls: ['../fees-structure/fees-structure.component.css', './fee-faq.component.css']
})
export class FeeFaqComponent {
  faqs = [
    { q: 'Is the fee payable in instalments?', a: 'Instalment options, if available, are listed in your offer letter.' },
    { q: 'What is the refund policy?', a: 'Refunds follow the university Cancellation Policy page and UGC guidelines.' },
    { q: 'Are scholarships available?', a: 'Yes. Merit and need-based scholarships are listed under Scholarships & Financial Aid.' }
  ];
}