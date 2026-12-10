import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-ee-highlights',
  standalone: true,
  imports: [NgFor],
  templateUrl: './ee-highlights.component.html',
  styleUrls: ['../eligibility-entrance-exams/eligibility-entrance-exams.component.css','./ee-highlights.component.css']
})
export class EeHighlightsComponent {
  highlights = [
    { icon: 'bi-journal-check', value: 'Merit Based', label: 'Most programmes' },
    { icon: 'bi-pencil-square', value: 'NEET / PNST', label: 'Ayurveda & Nursing' },
    { icon: 'bi-bar-chart-line', value: 'CAT / GATE / GPAT', label: 'Scores considered' },
    { icon: 'bi-mortarboard', value: 'Ph.D. Entrance', label: 'Conducted by MU' }
  ];
}