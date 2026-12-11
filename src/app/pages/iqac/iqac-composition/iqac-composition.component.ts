import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { IQAC } from '../iqac.data';

@Component({
  selector: 'app-iqac-composition',
  standalone: true,
  imports: [NgFor],
  templateUrl: './iqac-composition.component.html',
  styleUrls: ['../iqac/iqac.component.css', './iqac-composition.component.css']
})
export class IqacCompositionComponent {
  groups = IQAC.composition;
}