import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-dept-placements',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dept-placements.component.html',
  styleUrl: './dept-placements.component.css'
})
export class DeptPlacementsComponent {
 stats = [
    { value: '—', label: 'Highest Package (TBC)' },
    { value: '—', label: 'Average Package (TBC)' },
    { value: '—', label: 'Students Placed (TBC)' }
  ];
  recruiters: { name: string; logo: string }[] = Array.from({ length: 6 }, () => ({ name: 'Recruiter', logo: '' }));
}
