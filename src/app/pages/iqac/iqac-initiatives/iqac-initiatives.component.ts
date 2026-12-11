import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { IQAC } from '../iqac.data';

@Component({
  selector: 'app-iqac-initiatives',
  standalone: true,
  imports: [NgFor],
  templateUrl: './iqac-initiatives.component.html',
  styleUrls: ['../iqac/iqac.component.css','./iqac-initiatives.component.css']
})
export class IqacInitiativesComponent {
  list = IQAC.initiativesList;
}