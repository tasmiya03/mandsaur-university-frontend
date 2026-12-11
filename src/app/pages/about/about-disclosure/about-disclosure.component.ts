import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-about-disclosure',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about-disclosure.component.html',
  styleUrl: './about-disclosure.component.css'
})
export class AboutDisclosureComponent {
 links = [
    { label: 'Public Self-Disclosures', url: '#' },
    { label: 'SWAYAM', url: '#' },
    { label: 'IQAC', url: '/internal-quality-assurance-cell-iqac' },
    { label: 'IICMU', url: '/IicmuComponent' },
    { label: 'CIKS', url: '#' },
    { label: 'Regulatory Approvals', url: '#' },
    { label: 'RTI', url: '#' },
    { label: 'Examination Notifications', url: '#' }
  ];
}
