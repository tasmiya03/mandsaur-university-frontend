import { Component } from '@angular/core';

@Component({
  selector: 'app-swayam-notice',
  standalone: true,
  templateUrl: './swayam-notice.component.html',
  styleUrls: ['./swayam-notice.component.css', '../swayam/swayam.component.css' ]
})
export class SwayamNoticeComponent {
  message = 'Enrolment is open now for the Jul – Dec 2025 semester.';
}