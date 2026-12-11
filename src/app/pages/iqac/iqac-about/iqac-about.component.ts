import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { IQAC } from '../iqac.data';

@Component({
  selector: 'app-iqac-about',
  standalone: true,
  imports: [NgFor],
  templateUrl: './iqac-about.component.html',
  styleUrls: ['../iqac/iqac.component.css', './iqac-about.component.css']
})
export class IqacAboutComponent {
  d = IQAC;

  initials(name: string): string {
    return name.replace('Dr. ', '').split(' ').map(w => w[0]).join('').slice(0, 2);
  }
}