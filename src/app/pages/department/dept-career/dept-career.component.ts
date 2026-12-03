import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dept-career',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dept-career.component.html',
  styleUrl: './dept-career.component.css'
})
export class DeptCareerComponent {
  careers = [
    { title: 'Software Developer', text: 'Design, build and maintain applications.' },
    { title: 'System Analyst', text: 'Analyse business needs and shape IT solutions.' },
    { title: 'Network Engineer', text: 'Build and secure network infrastructure.' },
    { title: 'System Designer', text: 'Architect scalable, reliable systems.' },
    { title: 'Cloud & Security Specialist', text: 'Cloud operations and cyber defence.' },
    { title: 'Entrepreneur / Researcher', text: 'Startups, innovation cells and Ph.D. research.' }
  ];
  pad(i: number): string { return String(i + 1).padStart(2, '0'); }
}
