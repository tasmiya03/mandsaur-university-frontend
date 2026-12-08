import {
  Component,HostListener,
  afterNextRender,
  CUSTOM_ELEMENTS_SCHEMA
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router'; 
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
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
  // TODO: apni virtual tour URL yahan daalein
  virtualTourUrl = 'https://YOUR-VIRTUAL-TOUR-URL';

  // TODO: brand film ka YouTube video ID daalein
  filmOpen = false;
  // filmUrl: SafeResourceUrl;

 
  openFilm()  { this.filmOpen = true; }
  closeFilm() { this.filmOpen = false; }

  @HostListener('document:keydown.escape')
  onEsc() { this.closeFilm(); }

  banners: any[] = [
    {
      eyebrow: 'DREAM • LEARN • LEAD',
      title: 'Start at MU, and lead anywhere in the world',
      button: 'Explore now',
      link: '/admission/application-form/',
      film: true,
      image: 'https://content.jdmagicbox.com/comp/mandsaur/r4/9999p7427.7427.160526164834.r9r4/catalogue/mandsaur-university-mandsaur-mhow-neemuch-by-pass-mandsaur-srq0pwk.jpg'
    },
    {
      eyebrow: 'DREAM • LEARN • LEAD',
      title: 'A universe of possibilities – designed for you',
      button: 'Take a campus tour',
      link: this.virtualTourUrl,
      external: true,
      image: 'assets/img/about.jpg'
    },
    {
      eyebrow: 'OUR DREAMERS',
      title: 'Now leading their future at',
      button: 'Discover MU',
      link: '/about/',
      image: 'https://meu.edu.in/wp-content/uploads/elementor/thumbs/DSC_3308-scaled-qxdlsevx6f0u9ly7kj63vg6k0od5ewbmbrx94mx85k.jpg',
      stories: [
        { name: 'Nandini Jain', placed: 'Amazon',      logos: ['assets/img/recruiter8.png'] },
        { name: 'Nitesh Jain',  placed: 'TCS & Wipro', logos: ['assets/img/recruiter17.png', 'assets/img/recruiter15.png'] },
        { name: 'Stuti Jain',   placed: 'Radix Web',   logos: ['assets/img/recruiter14.png'] },
        { name: 'Aarti Khatri', placed: 'TCS',         logos: ['assets/img/recruiter17.png'] }
      ]
    }
  ];
}
