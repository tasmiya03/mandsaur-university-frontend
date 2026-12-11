import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { IICMU } from '../iicmu.data';

@Component({
  selector: 'app-iicmu-overview',
  standalone: true,
  imports: [NgFor],
  templateUrl: './iicmu-overview.component.html',
  styleUrls: ['./iicmu-overview.component.css', '../iicmu/iicmu.component.css']
})
export class IicmuOverviewComponent {
  d = IICMU;
}