import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-scholarship-steps',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './scholarship-steps.component.html',
  styleUrls: ['../scholarships-aids/scholarships-aids.component.css', './scholarship-steps.component.css']
})
export class ScholarshipStepsComponent {
  steps = [
    { title: 'Explore', text: 'Explore the available scholarship categories.' },
    { title: 'Review',  text: 'Review the eligibility criteria.' },
    { title: 'Submit',  text: 'Submit the required documents along with your application.' }
  ];

  email = 'admissions@meu.edu.in';
  phone = '9424489426';
}