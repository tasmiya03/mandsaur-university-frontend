import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-fee-highlights',
  standalone: true,
  imports: [NgFor],
  templateUrl: './fee-highlights.component.html',
  styleUrls: ['../fees-structure/fees-structure.component.css','./fee-highlights.component.css']
})
export class FeeHighlightsComponent {
  items = [
    { icon: 'bi-calendar-check', value: 'Session 2026-27', label: 'Applicable fee year' },
    { icon: 'bi-cash-stack', value: 'Annual & Total', label: 'Both shown per programme' },
    { icon: 'bi-credit-card', value: 'Online Payment', label: 'UPI, cards, net banking' },
    { icon: 'bi-award', value: 'Scholarships', label: 'Merit & need based' }
  ];
}