import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { IQAC } from '../iqac.data';

@Component({
  selector: 'app-iqac-quality-circle',
  standalone: true,
  imports: [NgFor],
  templateUrl: './iqac-quality-circle.component.html',
  styleUrls: ['../iqac/iqac.component.css', './iqac-quality-circle.component.css']
})
export class IqacQualityCircleComponent {
  d = IQAC;
}