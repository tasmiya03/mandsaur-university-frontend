import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { scrollToSection } from '../shared/scroll.util';
@Component({
  selector: 'app-dept-subnav',
  imports: [CommonModule],
  templateUrl: './dept-subnav.component.html',
  styleUrl: './dept-subnav.component.css'
})
export class DeptSubnavComponent {
  go = scrollToSection;
  links = [
    { id: 'about', label: 'About' }, { id: 'programs', label: 'Programmes' },
    { id: 'labs', label: 'Infrastructure & Labs' }, { id: 'faculty', label: 'Faculty' },
    { id: 'career', label: 'Career Pathways' }, { id: 'stories', label: 'Testimonials' },
     { id: 'alumni', label: 'Alumni' }
  ];
}
