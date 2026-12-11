import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { IICMU } from '../iicmu.data';

@Component({
  selector: 'app-iicmu-offerings',
  standalone: true,
  imports: [NgFor],
  templateUrl: './iicmu-offerings.component.html',
  styleUrls: ['./iicmu-offerings.component.css', '../iicmu/iicmu.component.css']
})
export class IicmuOfferingsComponent {
  items = IICMU.offerings;
}