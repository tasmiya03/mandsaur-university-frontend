import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ADMISSION } from '../shared/admission.config';

@Component({
  selector: 'app-adm-intro',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './adm-intro.component.html',
  styleUrl: './adm-intro.component.css'
})
export class AdmIntroComponent {
 facts = [
    { value: ADMISSION.session, label: 'Admission session (applications open)' },
    { value: ADMISSION.applicationFee, label: 'Application fee' },
    { value: 'UG · PG · Diploma', label: 'Programme levels' }
  ];
}
