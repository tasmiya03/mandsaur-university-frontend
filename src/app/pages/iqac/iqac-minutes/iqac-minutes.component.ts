import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { IQAC } from '../iqac.data';

@Component({
  selector: 'app-iqac-minutes',
  standalone: true,
  imports: [NgFor],
  templateUrl: './iqac-minutes.component.html',
  styleUrls: ['../iqac/iqac.component.css', './iqac-minutes.component.css']
})
export class IqacMinutesComponent {
  years = IQAC.minutes;
  year = IQAC.minutes[0].year;

  get dates(): string[] {
    return this.years.find(m => m.year === this.year)?.dates ?? [];
  }

  // TODO: map each meeting date to its real PDF, e.g. /assets/iqac/minutes-2022-06-15.pdf
  pdfUrl(year: number, date: string): string {
    return '#';
  }
}