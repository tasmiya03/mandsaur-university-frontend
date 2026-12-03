import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-dept-labs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dept-labs.component.html',
  styleUrl: './dept-labs.component.css'
})
export class DeptLabsComponent {
 labs = [
    { name: 'Computer Lab', text: '15 labs strategically designed for practical exposure.', img: 'assets/img/lab.jpg' },
    { name: 'Programming & Software Lab', text: 'Details to be supplied by department.', img: 'assets/img/lab.jpg' },
    { name: 'Networking & Security Lab', text: 'Details to be supplied by department.', img: 'assets/img/lab.jpg' }
  ];
}
