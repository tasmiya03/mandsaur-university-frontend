import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-courses-section',
  standalone: true,
  imports: [RouterLink ,CommonModule],
  templateUrl: './courses-section.component.html',
  styleUrl: './courses-section.component.css'
})
export class CoursesSectionComponent {
programmes = [
    {
      number: '01',
      title: 'Engineering & Technology',
      description: 'Build expertise in computer science, electrical, mechanical and emerging technologies.',
      image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=80',
      link: '/faculty-of-engineering-and-technology/'
    },
    {
      number: '02',
      title: 'Pharmacy',
      description: 'Explore pharmaceutical sciences through practical learning and industry exposure.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80',
      link: '/admission/'
    },
    {
      number: '03',
      title: 'Life Sciences',
      description: 'Discover biotechnology, microbiology and the science shaping tomorrow.',
      image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=900&q=80',
      link: '/faculty-of-life-sciences/'
    },
  //   {
  //     number: '04',
  //     title: 'Agriculture Sciences',
  //     description: 'Learn modern agricultural practices, research and sustainable development.',
  //     image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
  //     link: '/admission/'
  //   },
  //   {
  //     number: '05',
  //     title: 'Business & Commerce',
  //     description: 'Develop business knowledge, leadership and professional capabilities.',
  //     image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=80',
  //     link: '/admission/'
  //   },
  //   {
  //     number: '06',
  //     title: 'Education & Arts',
  //     description: 'Explore education, communication, fashion, physical education and more.',
  //     image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=80',
  //     link: '/admission/'
  //   }
  ];

}
