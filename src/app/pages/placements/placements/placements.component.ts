import {
  Component,
  AfterViewInit,
  CUSTOM_ELEMENTS_SCHEMA,
  ElementRef,
  ViewChild,
  OnDestroy
} from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { RouterLink } from '@angular/router';
import { TopRecruitersSectionComponent } from '../../../components/top-recruiters-section/top-recruiters-section.component'; 
import { StudentsTestimonialsComponent } from '../../../components/students-testimonials/students-testimonials.component';
import { StudentsPlacementGalleryComponent } from '../../../components/students-placement-gallery/students-placement-gallery.component';
import { NewsletterSectionComponent } from '../../../components/newsletter-section/newsletter-section.component';
interface StudentStory {
  name: string;
  course: string;
  company: string;
  role: string;
  initials: string;
  quote: string;
}

@Component({
  selector: 'app-placements',
  standalone: true,
   imports: [RouterLink,CommonModule, TopRecruitersSectionComponent  ,StudentsTestimonialsComponent,StudentsPlacementGalleryComponent,NewsletterSectionComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './placements.component.html',
  styleUrls: ['./placements.component.css']
})
export class PlacementsComponent  {

  packageHighlights = [
    {
      label: 'HIGHEST PACKAGE',
      value: 'XXXX',
      description: 'A milestone worth celebrating'
    },
    {
      label: 'WE ARE RIDING HIGH ON SUCCESS',
      value: 'XXXX',
      description: 'More achievements. More possibilities.'
    }
  ];

  studentStories: StudentStory[] = [
    {
      name: 'Rahman Mansuri',
      course: 'BCA · Batch 2025–26',
      company: 'TCS',
      role: 'Trainee',
      initials: 'RM',
      quote: 'My journey throughout the BCA program has been filled with learning, growth, and opportunities to enhance my technical and professional skills. Practical exposure and placement preparation activities helped boost my confidence.'
    },
    {
      name: 'Pragya Nigam',
      course: 'B. Pharma · Batch 2025–26',
      company: 'Alembic Pharmaceuticals Ltd.',
      role: 'Placed at',
      initials: 'PN',
      quote: 'The comprehensive curriculum, practical laboratory sessions, and continuous guidance from faculty members helped me develop a strong foundation in pharmaceutical sciences and prepare for professional challenges.'
    },
    {
      name: 'Sneha Solanki',
      course: 'D. Pharm · Batch 2025–26',
      company: 'Alembic Pharmaceuticals Ltd.',
      role: 'Placed at',
      initials: 'SS',
      quote: 'The constant support of faculty members and hands-on laboratory experience helped strengthen my technical skills. Training sessions and career development activities further enhanced my confidence.'
    },
    {
      name: 'Priyanshi Patidar',
      course: 'B. Pharma · Batch 2025–26',
      company: 'Annova Solutions',
      role: 'Trainee Coder',
      initials: 'PP',
      quote: 'Practical exposure through laboratory sessions and skill-development initiatives played an important role in shaping my career aspirations and preparing me for the professional world.'
    },
    {
      name: 'Jayant Jat',
      course: 'B. Pharma · Batch 2025–26',
      company: 'Cipla Ltd.',
      role: 'Trainee',
      initials: 'JJ',
      quote: 'The blend of theoretical knowledge and practical training, along with guidance from faculty members, helped me enhance my technical skills and prepare for the pharmaceutical sector.'
    },
    {
      name: 'Soumya Dungarwal',
      course: 'BBA · Batch 2025–26',
      company: 'Glowlogics Solutions Private Limited',
      role: 'Inside Sales Representative',
      initials: 'SD',
      quote: 'Practical learning, industry-oriented projects, workshops, and continuous guidance helped me develop business understanding, communication, and professional skills.'
    }
  ];

   

 

 

  

 
 

  // Replace these paths with the official logo files
  // downloaded from the university's approved brand assets.
  recruiters = [
    { name: 'TCS', logo: 'assets/images/recruiters/tcs.png' },
    { name: 'Sun Pharma', logo: 'assets/images/recruiters/sun-pharma.png' },
    { name: 'Alembic', logo: 'assets/images/recruiters/alembic.png' },
    { name: 'Cipla', logo: 'assets/images/recruiters/cipla.png' },
    { name: 'Annova Solutions', logo: 'assets/images/recruiters/annova.png' },
    { name: 'Wind World', logo: 'assets/images/recruiters/wind-world.png' },
    { name: 'AgroStar', logo: 'assets/images/recruiters/agrostar.png' },
    { name: 'GKMIT', logo: 'assets/images/recruiters/gkmit.png' }
  ];

  applyUrl = '/admission/';
 

 

  

  pad(value: number): string {
    return String(value).padStart(2, '0');
  }
}