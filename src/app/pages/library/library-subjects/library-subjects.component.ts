import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-library-subjects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './library-subjects.component.html',
  styleUrls: ['../library/library.component.css', './library-subjects.component.css']
})
export class LibrarySubjectsComponent {
  subjects = [
    'ME', 'ECE', 'CS IT & MCA', 'EEE', 'Civil', 'Diploma',
    'M.Tech Digital Communication', 'M.Tech Ind. Mang. Eng.', 'M.Tech (CIM)', 'M.Tech.(E.T.)', 'M. Tech power',
    'MBA', 'BBA', 'BCA', 'B.Com', 'Fashion Design', 'Tourism', 'Library Science',
    'Journalism and Mass Communication', 'Education',
    'Basic Science Books (Maths, Physics, Chemistry, Communication Skills)'
  ];
}