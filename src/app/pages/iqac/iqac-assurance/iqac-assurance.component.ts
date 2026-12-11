import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IQAC } from '../iqac.data';

@Component({
  selector: 'app-iqac-assurance',
  standalone: true,
  imports: [NgFor, NgIf, FormsModule],
  templateUrl: './iqac-assurance.component.html',
  styleUrls: ['../iqac/iqac.component.css', './iqac-assurance.component.css']
})
export class IqacAssuranceComponent {
  search = '';
  all = IQAC.initiatives.map((x, i) => ({ no: i + 1, title: x[0], assurance: x[1] }));

  get filtered() {
    const s = this.search.trim().toLowerCase();
    return this.all.filter(r => (r.title + ' ' + r.assurance).toLowerCase().includes(s));
  }
}