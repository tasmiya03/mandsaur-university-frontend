import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NewsletterSectionComponent } from '../../components/newsletter-section/newsletter-section.component';
interface Position {
  title: string;
  category: string;
  label: string;
}
@Component({
  selector: 'app-career',
  standalone: true,
  imports: [CommonModule, FormsModule, NewsletterSectionComponent],
  templateUrl: './career.component.html',
  styleUrls: ['./career.component.css']
})
export class CareerComponent {
  
  // CONTACT DETAILS
  // Apne existing contact details yahan maintain karna.
 careerEmail = 'hr@meu.edu.in';
  careerPhone = '6232874161';

  applyUrl = 'https://www.meu.edu.in/';
  posterImage = 'assets/img/career-poster.jpg';

  // FILTER TABS
  tabs = [
    'All',
    'Leadership',
    'Teaching',
    'Non-Teaching'
  ];

  activeTab = 'All';

  // SEARCH AND PAGINATION
  searchTerm = '';
  currentPage = 1;
  pageSize = 6;

  // ALL OPEN POSITIONS
  positions: Position[] = [

    // LEADERSHIP
    {
      title: 'Vice Chancellor',
      category: 'Leadership',
      label: 'Leadership Role'
    },

    // TEACHING POSITIONS
    {
      title: 'Dean / Director',
      category: 'Teaching',
      label: 'Teaching Positions'
    },
    {
      title: 'Professor',
      category: 'Teaching',
      label: 'Teaching Positions'
    },
    {
      title: 'Associate Professor',
      category: 'Teaching',
      label: 'Teaching Positions'
    },
    {
      title: 'Assistant Professor',
      category: 'Teaching',
      label: 'Teaching Positions'
    },

    // ADMINISTRATION
    {
      title: 'Deputy Registrar – Examination / Administration',
      category: 'Non-Teaching',
      label: 'Administration'
    },
    {
      title: 'Assistant Controller of Examinations',
      category: 'Non-Teaching',
      label: 'Administration'
    },
    {
      title: 'Assistant Director – IQAC',
      category: 'Non-Teaching',
      label: 'Administration'
    },
    {
      title: 'TPO (Training and Placement Officer)',
      category: 'Non-Teaching',
      label: 'Administration'
    },

    // HUMAN RESOURCES & TRAINING
    {
      title: 'General Manager – HR',
      category: 'Non-Teaching',
      label: 'Human Resources & Training'
    },
    {
      title: 'HR Manager',
      category: 'Non-Teaching',
      label: 'Human Resources & Training'
    },
    {
      title: 'Soft Skills Trainer',
      category: 'Non-Teaching',
      label: 'Human Resources & Training'
    },

    // FINANCE, ACCOUNTS & STORES
    {
      title: 'Accountant',
      category: 'Non-Teaching',
      label: 'Finance, Accounts & Stores'
    },
    {
      title: 'Assistant Storekeeper',
      category: 'Non-Teaching',
      label: 'Finance, Accounts & Stores'
    },

    // ACADEMIC & TECHNICAL SUPPORT
    {
      title: 'Lab Technician',
      category: 'Non-Teaching',
      label: 'Academic & Technical Support'
    },
    {
      title: 'Lab Assistant',
      category: 'Non-Teaching',
      label: 'Academic & Technical Support'
    },
    {
      title: 'Lab Attendant',
      category: 'Non-Teaching',
      label: 'Academic & Technical Support'
    },

    // OPERATIONS & OFFICE SUPPORT
    {
      title: 'Office Executive',
      category: 'Non-Teaching',
      label: 'Operations & Office Support'
    },
    {
      title: 'Record Keeper',
      category: 'Non-Teaching',
      label: 'Operations & Office Support'
    },

    // LOGISTICS & FACILITIES
    {
      title: 'Transport Officer',
      category: 'Non-Teaching',
      label: 'Logistics & Facilities'
    },
    {
      title: 'Driver',
      category: 'Non-Teaching',
      label: 'Logistics & Facilities'
    },
    {
      title: 'Security Guard',
      category: 'Non-Teaching',
      label: 'Logistics & Facilities'
    },
    {
      title: 'Staff Nurse',
      category: 'Non-Teaching',
      label: 'Logistics & Facilities'
    },
    {
      title: 'Peon',
      category: 'Non-Teaching',
      label: 'Logistics & Facilities'
    }

  ];

  // FILTER BY CATEGORY AND SEARCH
  get filtered(): Position[] {

    const search = this.searchTerm.trim().toLowerCase();

    return this.positions.filter(position => {

      const matchesTab =
        this.activeTab === 'All' ||
        position.category === this.activeTab;

      const matchesSearch =
        !search ||
        position.title.toLowerCase().includes(search) ||
        position.label.toLowerCase().includes(search) ||
        position.category.toLowerCase().includes(search);

      return matchesTab && matchesSearch;

    });

  }

  // TOTAL PAGES
  get totalPages(): number {
    return Math.ceil(this.filtered.length / this.pageSize);
  }

  // PAGINATED JOBS
  get paginatedPositions(): Position[] {

    const start = (this.currentPage - 1) * this.pageSize;

    return this.filtered.slice(
      start,
      start + this.pageSize
    );

  }

  // PAGE NUMBERS
  get pageNumbers(): number[] {

    return Array.from(
      { length: this.totalPages },
      (_, index) => index + 1
    );

  }

  // STARTING ITEM
  get startItem(): number {

    if (!this.filtered.length) {
      return 0;
    }

    return (this.currentPage - 1) * this.pageSize + 1;

  }

  // ENDING ITEM
  get endItem(): number {

    return Math.min(
      this.currentPage * this.pageSize,
      this.filtered.length
    );

  }

  // CATEGORY COUNTS
  count(tab: string): number {

    if (tab === 'All') {
      return this.positions.length;
    }

    return this.positions.filter(
      position => position.category === tab
    ).length;

  }

  // CHANGE TAB
  changeTab(tab: string): void {

    this.activeTab = tab;
    this.currentPage = 1;

  }

  // SEARCH CHANGE
  onSearchChange(): void {

    this.currentPage = 1;

  }

  // CLEAR SEARCH
  clearSearch(): void {

    this.searchTerm = '';
    this.currentPage = 1;

  }

  // CHANGE PAGE
  goToPage(page: number): void {

    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }

  }

 
 

  reasons = [
    { icon: 'bi-mortarboard', title: 'Pursue Academic Excellence',
      text: 'Our academic culture values intellectual inquiry, critical thinking and continuous learning. Faculty members are encouraged to pursue excellence in teaching and deepen their learning.' },
    { icon: 'bi-lightbulb', title: 'Advance Research',
      text: 'Funding assistance, research initiatives and academic partnerships create opportunities for ideas to evolve into meaningful contributions for industry, society and the academic community.' },
    { icon: 'bi-people', title: 'Collaborate with Scholars',
      text: 'Our academic community includes accomplished scholars, researchers and professionals who bring diverse perspectives and expertise to the university.' },
    { icon: 'bi-heart', title: 'Supportive Ecosystem',
      text: 'We are committed to helping our people succeed, both professionally and personally.' }
  ];

  benefits = [
    'Competitive compensation aligned with UGC norms',
    'Opportunities for academic advancement and leadership development',
    'Research support and funding assistance',
    'Faculty development programmes, workshops and training initiatives',
    'On-campus residential facilities',
    'Health and insurance benefits',
    'Fee concessions for wards as per university policy'
  ];

  applyLink(title: string): string {
    return `mailto:${this.careerEmail}?subject=${encodeURIComponent('Application for ' + title)}`;
  }
}