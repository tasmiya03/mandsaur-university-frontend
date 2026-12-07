import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewsletterSectionComponent } from '../../components/newsletter-section/newsletter-section.component';
interface LinkItem { label: string; url: string; }
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-phd-entrance-exam',
  standalone: true, // remove this line + the imports line if your project uses NgModules, and declare it in the module instead
  imports: [CommonModule,NewsletterSectionComponent,RouterLink],
  templateUrl: './phd-entrance-exam.component.html',
  styleUrls: ['./phd-entrance-exam.component.css']
})
export class PhdEntranceExamComponent {
  banner = {
    title: 'Take the first step towards doctoral research',
    subtitle: 'Applications are invited for admission in the Ph.D. program in the following departments for the session July 2026.',
    image: 'assets/images/phd-banner.jpg' // replace with a real image from the live site
  };

  // "Link course wise" -> The Syllabus
  syllabus: LinkItem[] = [
    { label: 'Agriculture Science', url: '#' },
    { label: 'Pharmacy', url: '#' },
    { label: 'Life Science', url: '#' },
    { label: 'Electrical and Electronics Engineering', url: '#' },
    { label: 'Computer Science Application', url: '#' },
    { label: 'Computer Science Engineering', url: '#' },
    { label: 'Education', url: '#' },
    { label: 'Physical Education', url: '#' },
    { label: 'Management and Commerce', url: '#' },
    { label: 'Ayurveda', url: '#' },
    { label: 'Mathematics', url: '#' },
    { label: 'Mechanical Engineering', url: '#' },
    { label: 'Research Methodology', url: '#' },
    { label: 'Fashion Design', url: '#' },
    { label: 'Journalism & Mass Communication', url: '#' },
    { label: 'Library Information Science', url: '#' },
    { label: 'English & Communication Skills', url: '#' }
  ];

  // "Link course wise" -> Important details
  details: LinkItem[] = this.syllabus.map(s => ({ label: s.label, url: '#' }));

  applyUrl = '#';   // Form link -> Apply now
  resultUrl = '#';  // Link -> Results - 2026-27

  research = {
    heading: 'Lead the way through transformative research',
    links: [
      { label: 'Patents', icon: 'bi-lightbulb', url: '#', text: 'Innovations and intellectual property filed by our researchers.' },
      { label: 'Publications', icon: 'bi-journal-richtext', url: '#', text: 'Peer-reviewed papers, books and conference proceedings.' },
      { label: 'Research Facilities', icon: 'bi-buildings', url: '#', text: 'Labs, libraries and equipment that support your work.' }
    ]
  };

  contact = {
    emails: ['phd@meu.edu.in', 'assistant.deanresearchPHD@meu.edu.in'],
    phones: ['8103579722', '7415933959']
  };
}