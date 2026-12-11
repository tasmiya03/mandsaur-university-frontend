
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Recruiter {
  name: string;
  logo: string;
  sector: string;
  broken?: boolean;
}

@Component({
  selector: 'app-top-recruiters-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './top-recruiters-section.component.html',
  styleUrl: './top-recruiters-section.component.css'
})
export class TopRecruitersSectionComponent {

  readonly allSectors = 'All';
  activeSector = 'All';

  recruiters: Recruiter[] = [
    // IT & Consulting
    { name: 'Microsoft', logo: 'recruiter.png', sector: 'IT & Consulting' },
    { name: 'Amazon', logo: 'recruiter8.png', sector: 'IT & Consulting' },
    { name: 'IBM', logo: 'recruiter5.png', sector: 'IT & Consulting' },
    { name: 'Hewlett Packard', logo: 'recruiter2.png', sector: 'IT & Consulting' },
    { name: 'Accenture', logo: 'recruiter9.png', sector: 'IT & Consulting' },
    { name: 'Capgemini', logo: 'recruiter6.png', sector: 'IT & Consulting' },
    { name: 'TCS', logo: 'recruiter17.png', sector: 'IT & Consulting' },
    { name: 'Infosys', logo: 'recruiter16.png', sector: 'IT & Consulting' },
    { name: 'Wipro', logo: 'recruiter15.png', sector: 'IT & Consulting' },
    { name: 'Tech Mahindra', logo: 'recruiter3.png', sector: 'IT & Consulting' },
    { name: 'Radixweb', logo: 'recruiter14.png', sector: 'IT & Consulting' },
    { name: 'Arcgate', logo: 'recruiter23.png', sector: 'IT & Consulting' },
    { name: 'Evince Development', logo: 'recruiter35.png', sector: 'IT & Consulting' },
    { name: 'GKM IT', logo: 'recruiter31.png', sector: 'IT & Consulting' },
    { name: 'Annova', logo: 'recruiter29.png', sector: 'IT & Consulting' },
    { name: 'VisionWaves', logo: 'recruiter25.png', sector: 'IT & Consulting' },
    { name: 'bluQQ', logo: 'recruiter26.png', sector: 'IT & Consulting' },
    { name: 'Inspark Technologies', logo: 'recruiter30.jpg', sector: 'IT & Consulting' },
    { name: 'IndiaMART', logo: 'recruiter34.jpg', sector: 'IT & Consulting' },

    // Pharma
    { name: 'Sun Pharma', logo: 'recruiter12.png', sector: 'Pharma' },
    { name: 'Cipla', logo: 'recruiter22.png', sector: 'Pharma' },
    { name: 'Ranbaxy', logo: 'recruiter11.png', sector: 'Pharma' },
    { name: 'Alembic', logo: 'recruiter21.png', sector: 'Pharma' },
    { name: 'Macleods', logo: 'recruiter24.png', sector: 'Pharma' },
    { name: 'Choksi Laboratories', logo: 'recruiter20.png', sector: 'Pharma' },

    // Banking & Finance
    { name: 'HSBC', logo: 'recruiter7.png', sector: 'Banking & Finance' },
    { name: 'Venture Fincorp', logo: 'recruiter19.png', sector: 'Banking & Finance' },
    { name: 'Smriti Bank', logo: 'recruiter36.png', sector: 'Banking & Finance' },

    // Manufacturing & Energy
    { name: 'Force Motors', logo: 'recruiter4.png', sector: 'Manufacturing & Energy' },
    { name: 'Kasta Pipes', logo: 'recruiter28.png', sector: 'Manufacturing & Energy' },
    { name: 'EF Polymer', logo: 'recruiter27.png', sector: 'Manufacturing & Energy' },
    { name: 'Wind World', logo: 'recruiter32.png', sector: 'Manufacturing & Energy' },
    { name: 'Powercret', logo: 'recruiter33.png', sector: 'Manufacturing & Energy' },

    // Agri & Biotech
    { name: 'Gramophone', logo: 'recruiter10.png', sector: 'Agri & Biotech' },
    { name: 'AgroStar', logo: 'recruiter18.png', sector: 'Agri & Biotech' },
    { name: 'Jivan Biotech', logo: 'recruiter13.jpg', sector: 'Agri & Biotech' }
  ];

  // Static sectors list - created only once
  readonly sectors = [
    { name: 'All', count: 36 },
    { name: 'IT & Consulting', count: 19 },
    { name: 'Pharma', count: 6 },
    { name: 'Banking & Finance', count: 3 },
    { name: 'Manufacturing & Energy', count: 5 },
    { name: 'Agri & Biotech', count: 3 }
  ];

  // Initially display all recruiters
  visibleRecruiters: Recruiter[] = [...this.recruiters];

  // Filter recruiters only when a tab is clicked
  select(sector: string): void {

    if (this.activeSector === sector) {
      return;
    }

    this.activeSector = sector;

    if (sector === this.allSectors) {
      this.visibleRecruiters = [...this.recruiters];
    } else {
      this.visibleRecruiters = this.recruiters.filter(
        recruiter => recruiter.sector === sector
      );
    }
  }

  trackByName(index: number, recruiter: Recruiter): string {
    return recruiter.name;
  }

  trackBySector(index: number, sector: { name: string }): string {
    return sector.name;
  }
}
