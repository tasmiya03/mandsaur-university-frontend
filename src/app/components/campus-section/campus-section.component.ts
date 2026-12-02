
import {
  Component,
  afterNextRender,
  CUSTOM_ELEMENTS_SCHEMA
} from '@angular/core';

import { CommonModule } from '@angular/common';
// import { RouterLink } from '@angular/router';

interface CampusFeature {
  title: string;
  description: string;
  image: string;
}

@Component({
  selector: 'app-campus-section',
  standalone: true,
  imports: [
    CommonModule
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
      image: 'assets/img/campus5.jpg'
    },

    {
      title: 'Student Interaction',
      description: 'Learning and interaction beyond classrooms.',
      // image: 'assets/images/campus-gallery/campus-02.jpg'
      image: 'assets/img/campus2.jpg'
    },

    {
      title: 'Campus Life',
      description: 'Memorable moments with the university community.',
      image: 'assets/img/campus3.jpg'
    },

    {
      title: 'Student Engagement',
      description: 'Collaborative learning and student engagement.',
      image: 'assets/img/campus6.jpg'
    },

    {
      title: 'Cultural Activities',
      description: 'Celebrating talent and creativity.',
      image: 'assets/img/campus4.jpg'
    },

    {
      title: 'University Events',
      description: 'Special events and celebrations at MU.',
      image: 'assets/img/campus5.jpg'
    },

    {
      title: 'Campus Celebrations',
      description: 'Celebrating achievements and togetherness.',
      image: 'assets/img/campus6.jpg'
    },

    {
      title: 'Student Performances',
      description: 'Showcasing student talent and creativity.',
      image: 'assets/img/campus.jpg'
    },

    {
      title: 'Campus Fest',
      description: 'A vibrant university festival experience.',
      image: 'assets/img/campus2.jpg'
    },

    {
      title: 'Student Activities',
      description: 'Experiences and memories from campus life.',
      image: 'assets/img/campus3.jpg'
    },

    {
      title: 'Annual Convocation',
      description: 'Celebrating academic achievements.',
      image: 'assets/img/campus4.jpg'
    },

    {
      title: 'Graduation Ceremony',
      description: 'Honouring the success of our graduates.',
      image: 'assets/img/campus5.jpg'
    },

    {
      title: 'Campus Events',
      description: 'Engaging events and university activities.',
      image: 'assets/img/campus6.jpg'
    },

    {
      title: 'Student Gatherings',
      description: 'Building friendships and lifelong memories.',
      image: 'assets/img/campus.jpg'
    },

    {
      title: 'Live Performances',
      description: 'Music, entertainment and campus celebrations.',
      image: 'assets/img/campus2.jpg'
    }

  ];
}
