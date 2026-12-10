import { Component } from '@angular/core';
import { NgClass, NgFor } from '@angular/common';

@Component({
  selector: 'app-ee-exams',
  standalone: true,
  imports: [NgFor, NgClass],
  templateUrl: './ee-exams.component.html',
  styleUrls: ['../eligibility-entrance-exams/eligibility-entrance-exams.component.css','./ee-exams.component.css']
})
export class EeExamsComponent {
  exams = [
    { name: 'NEET (UG)', desc: 'National entrance test for Ayurveda and other medical pathways.', tag: 'National', icon: 'bi-heart-pulse' },
    { name: 'PNST', desc: 'Pre-Nursing Selection Test used for B.Sc. Nursing admissions.', tag: 'State', icon: 'bi-clipboard2-pulse' },
    { name: 'JEE Main', desc: 'Score can be considered for B.Tech engineering programmes.', tag: 'National', icon: 'bi-cpu' },
    { name: 'GATE', desc: 'Considered for M.Tech and research programmes.', tag: 'National', icon: 'bi-gear-wide-connected' },
    { name: 'CAT', desc: 'Considered for MBA / management programmes.', tag: 'National', icon: 'bi-graph-up-arrow' },
    { name: 'GPAT', desc: 'Considered for M.Pharm admissions.', tag: 'National', icon: 'bi-capsule' }
  ];
}