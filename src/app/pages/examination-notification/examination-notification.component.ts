import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';

interface Row {
  course: string;
  centre?: string;
  sem: string;
  exam?: string;
  url: string;
}
interface Section {
  key: string;
  label: string;
  sub: string;
  title: string;
  kind: 'tt' | 'rs';
  note?: string;
  rows: Row[];
}

// TODO: har row ka asli PDF / GNUMS portal link yahan daalo
const tt = (course: string, centre: string, sem: string, url: string = '#'): Row =>
  ({ course, centre, sem, url });
const rs = (course: string, sem: string, exam: string, url: string = '#'): Row =>
  ({ course, sem, exam, url });

@Component({
  selector: 'app-examination-notification',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './examination-notification.component.html',
  styleUrls: ['./examination-notification.component.css']
})
export class ExaminationNotificationComponent {
  query = '';

  sections: Section[] = [
    {
      key: 'main', kind: 'tt',
      label: 'Main Exam Time Table',
      sub: 'December 2025 · VII, V & III Semesters',
      title: 'Mandsaur University December 2025 Main Examination Time Table (VII, V & III Semesters)',
      rows: [
        tt('BBA, BCom, BA, BSc', '02, 03', 'V'),
        tt('BTech', '01', 'VII'),
        tt('BBA, BCom, BA, BSc, MSc, BPEd', '02, 03', 'III'),
        tt('BTech, Diploma, BCA', '01', 'V'),
        tt('BPharm, MPharm', '05', 'Combined VII, V & III'),
        tt('MBA', '02', 'III'),
        tt('BSc (Agriculture)', '04', 'Combined V and III'),
        tt('BTech, MTech, Diploma, BCA, MCA', '01', 'III')
      ]
    },
    {
      key: 'first', kind: 'tt',
      label: 'First Semester Time Table',
      sub: 'December 2025 · I Semester',
      title: 'Mandsaur University First Semester December 2025 Main Examination Time Table',
      rows: [
        tt('BPharm, MPharm', '05', 'I'),
        tt('BBA, BCom, BA, BLib, MLib', '02', 'I'),
        tt('BSc, MSc (Agr)', '04', 'I'),
        tt('MBA', '02', 'I'),
        tt('BTech, Diploma, BCA, MCA', '01', 'I'),
        tt('BSc, BEd, BPEd, MSc', '03', 'I')
      ]
    },
    {
      key: 'results', kind: 'rs',
      label: 'Result Notification',
      sub: 'June 2025 Examination',
      title: 'Result Notification',
      note: 'Students can view the results on the GNUMS Portal.',
      rows: [
        rs('MCA', 'IV', 'June 2025'),
        rs('BSc (Biotechnology, Microbiology & Forensic Science)', 'VI', 'June 2025'),
        rs('MSc (Biotechnology & Microbiology)', 'IV', 'June 2025'),
        rs('BTech (CSE, CSE (Specialization AI), EEE, Mechanical and Civil Engg.)', 'VIII', 'June 2025')
      ]
    }
  ];

  active: Section = this.sections[0];

  select(s: Section): void {
    this.active = s;
    this.query = '';
  }

  get filteredRows(): Row[] {
    const q = this.query.trim().toLowerCase();
    return this.active.rows.filter(r => r.course.toLowerCase().includes(q));
  }
}