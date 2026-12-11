import { Component } from '@angular/core';
import { NgFor, NgIf, NgSwitch, NgSwitchCase } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { IQAC } from '../iqac.data';
import { IqacBannerComponent } from '../iqac-banner/iqac-banner.component';
import { IqacAboutComponent } from '../iqac-about/iqac-about.component';
import { IqacListPanelComponent } from '../iqac-list-panel/iqac-list-panel.component';
import { IqacCompositionComponent } from '../iqac-composition/iqac-composition.component';
import { IqacQualityCircleComponent } from '../iqac-quality-circle/iqac-quality-circle.component';
import { IqacMinutesComponent } from '../iqac-minutes/iqac-minutes.component';
import { IqacInitiativesComponent } from '../iqac-initiatives/iqac-initiatives.component';
import { IqacAssuranceComponent } from '../iqac-assurance/iqac-assurance.component';
import { IqacPdfComponent } from '../iqac-pdf/iqac-pdf.component';
import { NewsletterSectionComponent } from '../../../components/newsletter-section/newsletter-section.component';
interface Tab { key: string; label: string; pdf?: boolean; }
@Component({
  selector: 'app-iqac',
   standalone: true,
  imports: [
    NgFor, NgIf, NgSwitch, NgSwitchCase, 
    IqacBannerComponent,IqacAboutComponent,IqacListPanelComponent,IqacCompositionComponent,
    IqacQualityCircleComponent,IqacMinutesComponent,IqacInitiativesComponent,IqacAssuranceComponent,
    IqacPdfComponent,NewsletterSectionComponent
  ],
  templateUrl: './iqac.component.html',
  styleUrl: './iqac.component.css'
})
export class IqacComponent {
 d = IQAC;
  active = 'about';

  tabs: Tab[] = [
    { key: 'about', label: 'About IQAC' },
    { key: 'goals', label: 'Goals of IQAC' },
    { key: 'composition', label: 'Composition of the IQAC' },
    { key: 'role', label: 'Role of the Coordinator' },
    { key: 'features', label: 'Operational Features of the IQAC' },
    { key: 'contribute', label: 'IQAC will facilitate / contribute' },
    { key: 'circle', label: 'Quality Circle: Aims & Objectives of Quality Circle' },
    { key: 'minutes', label: 'Minutes Of Meetings' },
    { key: 'initiatives', label: 'Quality Initiatives' },
    { key: 'assurance', label: 'Quality Assurance' },
    { key: 'circle-pdf', label: 'Composition of Quality Circle PDF', pdf: true },
    { key: 'policy-pdf', label: 'Quality Policy of the IQAC PDF', pdf: true }
  ];

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    // Open the tab named in the URL fragment, e.g. /internal-quality-assurance-cell-iqac#minutes
    this.route.fragment.subscribe(f => {
      if (f && this.tabs.some(t => t.key === f)) { this.active = f; }
    });
  }

  select(key: string): void {
    this.active = key;
    this.router.navigate([], { fragment: key, replaceUrl: true });
  }
}
