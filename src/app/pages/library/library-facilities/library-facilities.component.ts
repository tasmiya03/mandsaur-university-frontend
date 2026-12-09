
import { Component, afterNextRender, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-library-facilities',
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './library-facilities.component.html',
  styleUrls: [
    '../library/library.component.css',
    './library-facilities.component.css'
  ]
})
export class LibraryFacilitiesComponent {

  showSlider = false;

  constructor() {
    afterNextRender(() => {
      this.showSlider = true;
    });
  }

  facilities = [
    {
      no: '01',
      title: 'Reference Section',
      tag: 'Seats 100 students',
      image: 'assets/img/library/reference-section.jpg',
      text: 'Students have facility to refer different material of exceptional nature. Printed journals and reference books are available in it. Reference room can accommodate 100 students at a time.'
    },
    {
      no: '02',
      title: 'Information Center',
      tag: '12 computer nodes',
      image: 'assets/img/library/information-center.jpg',
      text: 'A part of library, the information center is well equipped with 12 computer nodes with internet access. It has an excellent collection of CDs and DVDs on science and technology for promoting audio visual learning for the students.'
    },
    {
      no: '03',
      title: 'E-Knowledge Center',
      tag: '12 computers',
      image: 'assets/img/library/e-knowledge-center.jpg',
      text: 'It is a part of central library and has about 12 computers, printer, scanner, CD/DVD writers, E-Databases & Journals access and a server comprising of the digital library. Students can access it and do their research study.'
    },
    {
      no: '04',
      title: 'Xerox and Other Facility',
      tag: 'Book Bank',
      image: 'assets/img/library/xerox-facility.jpg',
      text: "A separate Xerox machine for the students & faculty is available in the Library. Institute also encourages the students of SC/ST Category & other backward classes by maintaining an additional 'Book Bank' for them."
    }
  ];

}
