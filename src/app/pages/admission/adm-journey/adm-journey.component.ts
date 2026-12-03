import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ADMISSION } from '../shared/admission.config';
import { scrollToSection } from '../../department/shared/scroll.util';

import { RouterLink } from '@angular/router';
interface JourneyCard {
  no: string; title: string; text: string;
  href?: string;      // external link
  target?: string;    // same page section id
}
@Component({
  selector: 'app-adm-journey',
  imports: [CommonModule],
  templateUrl: './adm-journey.component.html',
  styleUrl: './adm-journey.component.css'
})
export class AdmJourneyComponent {
go = scrollToSection;

  cards: JourneyCard[] = [
    { no: '01', title: 'Download Brochure', text: 'Official brochure download link to be supplied.', href: ADMISSION.brochureUrl },
    { no: '02', title: 'Application Form', text: 'Apply online for the 2026-27 session. Application fee ' + ADMISSION.applicationFee + '.', href: ADMISSION.applyUrl },
    { no: '03', title: 'Eligibility & Entrance Exams', text: 'Course-wise requirements and entrance exam details.', target: 'eligibility' },
    { no: '04', title: 'Scholarships & Financial Aid', text: 'Scholarship options, conditions and documentation.', target: 'fees' },
    { no: '05', title: 'Fees', text: 'Verified fee schedules by programme.', target: 'fees' },
    { no: '06', title: 'Admission Schedule', text: 'Important dates and application deadlines.', target: 'dates' },
    { no: '07', title: 'Cancellation Policy', text: 'Official withdrawal and refund policy.', target: 'cancellation' },
    { no: '08', title: 'Enquire Today', text: 'Google Form or approved enquiry workflow.', href: ADMISSION.enquireUrl }
  ];

  // cards = ADMISSION_PAGES.filter(p => p.route !== '/admissions/procedure');
}
