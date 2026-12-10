import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-scholarship-support',
  standalone: true,
  templateUrl: './scholarship-support.component.html',
  styleUrls: ['../scholarships-aids/scholarships-aids.component.css', './scholarship-support.component.css']
})
export class ScholarshipSupportComponent {
  @Input() image = 'assets/img/about.jpg'; 
}