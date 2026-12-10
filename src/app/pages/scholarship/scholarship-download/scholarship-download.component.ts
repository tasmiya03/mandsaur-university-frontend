import { Component, Input } from '@angular/core';
@Component({
  selector: 'app-scholarship-download',
  standalone: true,
  imports:[],
  templateUrl: './scholarship-download.component.html',
  styleUrls: ['../scholarships-aids/scholarships-aids.component.css', './scholarship-download.component.css']
})
export class ScholarshipDownloadComponent { 
  @Input() fileUrl = 'https://meu.edu.in/wp-content/uploads/2026/05/MU-Scholarship-2026-27_0001.pdf';
}