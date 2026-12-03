import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { scrollToSection } from '../shared/scroll.util';

@Component({
  selector: 'app-dept-programs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dept-programs.component.html',
  styleUrl: './dept-programs.component.css'
})
export class DeptProgramsComponent {
go = scrollToSection;
  programs = [
    { level: 'UG', name: 'BCA', info: 'Bachelor of Computer Applications', elig: '10+2 (any stream)' },
    { level: 'UG', name: 'BCA (Cloud Computing)', info: 'Specialisation in cloud infrastructure', elig: '10+2 (any stream)' },
    { level: 'UG', name: 'BCA (Cyber Security & System Administration)', info: 'Network security & systems', elig: '10+2 (any stream)' },
    { level: 'PG', name: 'MCA', info: 'Master of Computer Applications', elig: 'To be confirmed' },
    { level: 'Ph.D.', name: 'Ph.D. in Computer Science', info: 'Research programme', elig: 'To be confirmed' }
  ];
}
