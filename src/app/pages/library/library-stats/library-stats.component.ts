import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-library-stats',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './library-stats.component.html',
  styleUrls: ['../library/library.component.css', './library-stats.component.css']
})
export class LibraryStatsComponent {
  stats = [
    { value: '42,245', label: 'Volumes' },
    { value: '12,198', label: 'Titles of textbooks & reference books' },
    { value: '68',     label: 'Print journals' },
    { value: '24',     label: 'Magazines' },
    { value: '100',    label: 'Reference room seats' },
    { value: '12+12',  label: 'Computers (Information & E-Knowledge)' }
  ];
}