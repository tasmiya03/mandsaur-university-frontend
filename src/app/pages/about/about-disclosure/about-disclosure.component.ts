import { Component } from '@angular/core';

@Component({
  selector: 'app-about-disclosure',
  standalone: true,
  imports: [],
  templateUrl: './about-disclosure.component.html',
  styleUrl: './about-disclosure.component.css'
})
export class AboutDisclosureComponent {
 links = [
    { label: 'Public Self-Disclosures', url: '#' },
    { label: 'SWAYAM', url: '#' },
    { label: 'IQAC', url: '#' },
    { label: 'IICMU', url: '#' },
    { label: 'CIKS', url: '#' },
    { label: 'Regulatory Approvals', url: '#' },
    { label: 'RTI', url: '#' },
    { label: 'Examination Notifications', url: '#' }
  ];
}
