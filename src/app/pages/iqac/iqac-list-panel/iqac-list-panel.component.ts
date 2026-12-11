import { Component, Input } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
 
@Component({
  selector: 'app-iqac-list-panel',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './iqac-list-panel.component.html',
  styleUrls: ['../iqac/iqac.component.css', './iqac-list-panel.component.css']
})
export class IqacListPanelComponent {
  @Input() label = '';
  @Input() title = '';
  @Input() intro = '';
  @Input() items: string[] = [];
}