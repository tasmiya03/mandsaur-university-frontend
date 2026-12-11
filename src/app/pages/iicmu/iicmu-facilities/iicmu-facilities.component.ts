import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { IICMU } from '../iicmu.data';

@Component({
  selector: 'app-iicmu-facilities',
  standalone: true,
  imports: [NgFor],
  templateUrl: './iicmu-facilities.component.html',
  styleUrls: ['./iicmu-facilities.component.css', '../iicmu/iicmu.component.css']
})
export class IicmuFacilitiesComponent {
  items = IICMU.facilities;
}