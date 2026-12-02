import {
  Component,
  afterNextRender,
  CUSTOM_ELEMENTS_SCHEMA
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-hero', 
    standalone: true,
  imports: [CommonModule, RouterLink],
   schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css', 
    host: {
    ngSkipHydration: 'true'
  }
})
export class HeroComponent {

    showSlider = false;

  constructor() {
    afterNextRender(() => {
      this.showSlider = true;
    });
  }
 banners = [
    {
      eyebrow: 'DREAM • LEARN • LEAD',
      title: 'Start at MU. Lead anywhere in the world.', 
      button: 'Explore now.',
      link: '/admission/',
       image: 'https://content.jdmagicbox.com/comp/mandsaur/r4/9999p7427.7427.160526164834.r9r4/catalogue/mandsaur-university-mandsaur-mhow-neemuch-by-pass-mandsaur-srq0pwk.jpg'
      
    },
    {
      eyebrow: 'DREAM • LEARN • LEAD',
      title: 'A UNIVERSE OF POSSIBILITIES - DESIGNED FOR YOU  ', 
      button: 'Take a campus tour',
      // link: this.virtualTourUrl,
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=2000&q=85'
    },
    {
      eyebrow: 'DREAMING. LEARNING. LEADING.',
      title: 'OUR DREAMERS NOW LEADING THEIR FUTURE AT - MU ', 
      button: 'Discover MU',
      link: '/about-us/',
      image: 'https://meu.edu.in/wp-content/uploads/elementor/thumbs/DSC_3308-scaled-qxdlsevx6f0u9ly7kj63vg6k0od5ewbmbrx94mx85k.jpg'
    }
  ];
}
