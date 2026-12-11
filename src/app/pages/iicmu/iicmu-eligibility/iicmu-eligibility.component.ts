import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { IICMU } from '../iicmu.data';

@Component({
  selector: 'app-iicmu-eligibility',
  standalone: true,
  imports: [NgFor],
  templateUrl: './iicmu-eligibility.component.html',
  styleUrls: ['./iicmu-eligibility.component.css', '../iicmu/iicmu.component.css']
})
export class IicmuEligibilityComponent {
  items = IICMU.whoCanApply;
}