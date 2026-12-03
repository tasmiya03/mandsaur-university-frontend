import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dept-faculty',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dept-faculty.component.html'
})
export class DeptFacultyComponent {
  faculty = [
    { name: 'Dr. Nilesh Jain', role: 'Head of Department', photo: '' },
    { name: 'Dr. B.K. Sharma', role: 'Professor', photo: '' },
    { name: 'Dr. Parth Gautam', role: 'Assistant Professor', photo: '' },
    { name: 'Dr. Prathviraj Singh Rathore', role: 'Assistant Professor', photo: '' },
    { name: 'Mr. Deepak Mehta', role: 'Assistant Professor', photo: '' },
    { name: 'Anamika Soni', role: 'Assistant Professor', photo: '' },
    { name: 'Swapnil Joshi', role: 'Assistant Professor', photo: '' },
    { name: 'Sachin Manekar', role: 'Assistant Professor', photo: '' },
    { name: 'Anoop Sunarthy', role: 'Assistant Professor', photo: '' },
    { name: 'Mohit Sahu', role: 'Assistant Professor', photo: '' }
  ];

  initials(name: string): string {
    return name.replace(/^(Dr\.|Mr\.|Mrs\.|Ms\.)\s*/i, '').split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
  }
}