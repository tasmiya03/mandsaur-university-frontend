import { Component } from '@angular/core';

@Component({
  selector: 'app-about-philosophy',
  standalone: true,
  imports: [],
  templateUrl: './about-philosophy.component.html',
  styleUrl: './about-philosophy.component.css'
})
export class AboutPhilosophyComponent {
  items = [
    { no: '01', title: 'Our Philosophy', text: 'Research-driven programmes, practical application and future-ready graduates.' },
    { no: '02', title: 'Vision & Mission', text: 'Excel in developing future ready individuals and nurturing their aspiration through purposeful education, advancing holistic learning, and inspiring leadership for societal and national progress.' },
    { no: '03', title: 'Mission', text: 'To cultivate a dynamic, inclusive, technology and value driven learning ecosystem integrating academics, research, creativity, and industry engagement.' }
  ];
}
