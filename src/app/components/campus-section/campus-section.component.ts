
import {
  Component,
  afterNextRender,
  CUSTOM_ELEMENTS_SCHEMA
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface CampusFeature {
  title: string;
  description: string;
  image: string;
}

@Component({
  selector: 'app-campus-section',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './campus-section.component.html',
  styleUrl: './campus-section.component.css'
})
export class CampusSectionComponent {
showSlider = false;

  constructor() {
    // Render Swiper only after Angular's initial browser render.
    afterNextRender(() => {
      this.showSlider = true;
    });
  }

  campusFeatures: CampusFeature[] = [

    {
      title: 'Campus Activities',
      description: 'Students enjoying campus activities.',
      image: 'assets/images/campus-gallery/campus-01.jpg'
    },

    {
      title: 'Student Interaction',
      description: 'Learning and interaction beyond classrooms.',
      image: 'assets/images/campus-gallery/campus-02.jpg'
    },

    {
      title: 'Campus Life',
      description: 'Memorable moments with the university community.',
      image: 'assets/images/campus-gallery/campus-03.jpg'
    },

    {
      title: 'Student Engagement',
      description: 'Collaborative learning and student engagement.',
      image: 'assets/images/campus-gallery/campus-04.jpg'
    },

    {
      title: 'Cultural Activities',
      description: 'Celebrating talent and creativity.',
      image: 'assets/images/campus-gallery/campus-05.jpg'
    },

    {
      title: 'University Events',
      description: 'Special events and celebrations at MU.',
      image: 'assets/images/campus-gallery/campus-06.jpg'
    },

    {
      title: 'Campus Celebrations',
      description: 'Celebrating achievements and togetherness.',
      image: 'assets/images/campus-gallery/campus-07.jpg'
    },

    {
      title: 'Student Performances',
      description: 'Showcasing student talent and creativity.',
      image: 'assets/images/campus-gallery/campus-08.jpg'
    },

    {
      title: 'Campus Fest',
      description: 'A vibrant university festival experience.',
      image: 'assets/images/campus-gallery/campus-09.jpg'
    },

    {
      title: 'Student Activities',
      description: 'Experiences and memories from campus life.',
      image: 'assets/images/campus-gallery/campus-10.jpg'
    },

    {
      title: 'Annual Convocation',
      description: 'Celebrating academic achievements.',
      image: 'assets/images/campus-gallery/campus-11.jpg'
    },

    {
      title: 'Graduation Ceremony',
      description: 'Honouring the success of our graduates.',
      image: 'assets/images/campus-gallery/campus-12.jpg'
    },

    {
      title: 'Campus Events',
      description: 'Engaging events and university activities.',
      image: 'assets/images/campus-gallery/campus-13.jpg'
    },

    {
      title: 'Student Gatherings',
      description: 'Building friendships and lifelong memories.',
      image: 'assets/images/campus-gallery/campus-14.jpg'
    },

    {
      title: 'Live Performances',
      description: 'Music, entertainment and campus celebrations.',
      image: 'assets/images/campus-gallery/campus-15.jpg'
    }

  ];
}
