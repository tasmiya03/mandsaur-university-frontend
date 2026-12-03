import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dept-alumni',
   standalone: true,
  imports: [CommonModule],
  templateUrl: './dept-alumni.component.html',
  styleUrl: './dept-alumni.component.css'
})
export class DeptAlumniComponent {
  alumni = [
    { name: 'Mr. Punit Kumar Singh', role: 'Designation, Company', batch: 'Batch', photo: 'https://meu.edu.in/wp-content/uploads/2024/06/Punit-Kumar-2006-AutoLiv-Germany-1-150x150.jpg' },
    { name: 'Mr. Punit Kumar Singh', role: 'Designation, Company', batch: 'Batch', photo: 'https://meu.edu.in/wp-content/uploads/2024/06/Punit-Kumar-2006-AutoLiv-Germany-1-150x150.jpg' },
    { name: 'Mr. Punit Kumar Singh', role: 'Designation, Company', batch: 'Batch', photo: 'https://meu.edu.in/wp-content/uploads/2024/06/Punit-Kumar-2006-AutoLiv-Germany-1-150x150.jpg' }
  ];
}
