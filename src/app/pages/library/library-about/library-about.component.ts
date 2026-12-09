import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-library-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './library-about.component.html',
  styleUrls: ['../library/library.component.css', './library-about.component.css']
})
export class LibraryAboutComponent {
  @Input() image = 'assets/img/library/library5.jpg';   // TODO

  highlights = [
    'Fully automated and computerized',
    'Linked to national and international networks via internet and LAN',
    'Reading section and reference section for books, journals, periodicals, CDs and current affairs magazines'
  ];
}