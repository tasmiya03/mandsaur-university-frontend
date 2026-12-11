import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { IICMU } from '../iicmu.data';

@Component({
  selector: 'app-iicmu-apply',
  standalone: true,
  imports: [NgIf],
  templateUrl: './iicmu-apply.component.html',
  styleUrls: ['./iicmu-apply.component.css', '../iicmu/iicmu.component.css']
})
export class IicmuApplyComponent {
  a = IICMU.apply;
  get phoneHref(): string { return 'tel:' + this.a.phone.replace(/[^+\d]/g, ''); }
}