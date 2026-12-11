import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-swayam-intro',
  standalone: true,
  imports: [NgFor],
  templateUrl: './swayam-intro.component.html',
  styleUrls: ['./swayam-intro.component.css', '../swayam/swayam.component.css' ]
})
export class SwayamIntroComponent {
  portalUrl = 'https://swayam.gov.in';

  // live page ka poster (PHOTO-2025-06-09-16-09-16) yahan rakho
  posterImage = 'assets/img/swayam.jpg';

  providers = ['UGC', 'NPTEL', 'IGNOU', 'CEC', 'IIM-B', 'AICTE', 'NITTTR'];
}