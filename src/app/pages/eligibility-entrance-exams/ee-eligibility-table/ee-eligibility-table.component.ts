import { Component } from '@angular/core';
import { NgClass, NgFor } from '@angular/common';

interface EligibilityRow { programme: string; duration: string; eligibility: string; selection: string; }
interface EligibilityLevel { key: string; label: string; icon: string; rows: EligibilityRow[]; }

@Component({
  selector: 'app-ee-eligibility-table',
  standalone: true,
  imports: [NgFor, NgClass],
  templateUrl: './ee-eligibility-table.component.html',
  styleUrls: ['../eligibility-entrance-exams/eligibility-entrance-exams.component.css','./ee-eligibility-table.component.css']
})
export class EeEligibilityTableComponent {
  activeLevel = 'ug';

  // NOTE: placeholder values – verify with client / official notifications
  levels: EligibilityLevel[] = [
    { key: 'diploma', label: 'Diploma', icon: 'bi-award', rows: [
      { programme: 'D.Pharm', duration: '2 Years', eligibility: '10+2 (PCB / PCM) from a recognised board', selection: 'Merit in qualifying exam' },
      { programme: 'Polytechnic Diploma', duration: '3 Years', eligibility: '10th pass from a recognised board', selection: 'Merit / State-level counselling' }
    ]},
    { key: 'ug', label: 'Undergraduate', icon: 'bi-backpack', rows: [
      { programme: 'B.Tech', duration: '4 Years', eligibility: '10+2 with Physics, Mathematics & Chemistry/Biology', selection: 'Merit / JEE Main score' },
      { programme: 'B.Pharm', duration: '4 Years', eligibility: '10+2 with PCB / PCM', selection: 'Merit / State counselling' },
      { programme: 'BAMS (Ayurveda)', duration: '5.5 Years', eligibility: '10+2 with Physics, Chemistry, Biology', selection: 'NEET (UG) qualified' },
      { programme: 'B.Sc. Nursing', duration: '4 Years', eligibility: '10+2 with PCB', selection: 'PNST / Merit' },
      { programme: 'BBA / BCA / B.Com', duration: '3 Years', eligibility: '10+2 from a recognised board', selection: 'Merit in qualifying exam' },
      { programme: 'B.Sc. (Agriculture)', duration: '4 Years', eligibility: '10+2 with PCB / PCM / Agriculture', selection: 'Merit in qualifying exam' }
    ]},
    { key: 'pg', label: 'Postgraduate', icon: 'bi-journal-bookmark', rows: [
      { programme: 'M.Tech', duration: '2 Years', eligibility: "Relevant Bachelor's degree (B.E. / B.Tech)", selection: 'Merit / GATE score' },
      { programme: 'MBA', duration: '2 Years', eligibility: "Bachelor's degree in any discipline", selection: 'Merit / CAT score' },
      { programme: 'M.Pharm', duration: '2 Years', eligibility: 'B.Pharm from a recognised university', selection: 'Merit / GPAT score' },
      { programme: 'MCA', duration: '2 Years', eligibility: 'BCA / B.Sc. (CS/IT) or equivalent', selection: 'Merit in qualifying exam' },
      { programme: 'M.Sc.', duration: '2 Years', eligibility: "Relevant Bachelor's degree", selection: 'Merit in qualifying exam' }
    ]},
    { key: 'phd', label: 'Ph.D.', icon: 'bi-lightbulb', rows: [
      { programme: 'Ph.D. (All Disciplines)', duration: '3–6 Years', eligibility: "Master's degree as prescribed by regulatory bodies", selection: 'MU Entrance Test + Presentation / NET-JRF exemption' }
    ]}
  ];

  get activeData(): EligibilityLevel {
    return this.levels.find(l => l.key === this.activeLevel) || this.levels[0];
  }

  setLevel(key: string): void { this.activeLevel = key; }
}