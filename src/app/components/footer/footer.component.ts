import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

interface FooterLink { label: string; routerLink: string; }

@Component({
  selector: 'app-footer',
  standalone: true,            // Angular 14+. For NgModule apps remove this + `imports`, and declare in your module.
  imports: [CommonModule, FormsModule,RouterLink],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css'],
})
export class FooterComponent {
  readonly year = new Date().getFullYear();

  /** Replace '#' with MEU's real social URLs */
  @Input() social = {
    instagram: '#',
    facebook: '#',
    x: '#',
    linkedin: '#',
    youtube: '#',
  };

  explore: FooterLink[] = [
    { label: 'About Us',            routerLink: '/about' }, 
    { label: 'Life at MU',          routerLink: '/life-at-mu' },
    { label: 'Research & Innovation', routerLink: 'research/phd-programs' }, 
    { label: 'Why Choose MU', routerLink: '/why-choose' },
    { label: 'Contact Us', routerLink: '/contact' },
  ];

  quickLinks: FooterLink[] = [
    { label: 'Admissions',               routerLink: '/admission/admission-procedure' },
    { label: 'Placements',               routerLink: '/placements' },
    { label: 'Examination Notifications', routerLink: '/examination-notification' },
    { label: 'RTI',                      routerLink: '/rti' },
    { label: 'Privacy Policy',           routerLink: '/privacy-policy' },
  ];

  contact = {
    address: 'By Pass Square, Revas Devda Road, S.H.-31, Mandsaur (M.P) -458001',
    email: 'admissions@meu.edu.in',
    phones: [
      { label: 'For Admission', display: '9424489426', tel: '+919424489426' },
      { label: 'Reception',     display: '9752122999', tel: '+919752122999' },
    ],
    // Opens Google Maps with the address; replace with MEU's exact map link if you have one
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=' +
            encodeURIComponent('Mandsaur University, By Pass Square, Revas Devda Road, Mandsaur 458001'),
  };

  email = '';

  subscribe(event: Event): void {
    event.preventDefault();
    // TODO: connect to your newsletter API
    console.log('Subscribe:', this.email);
  }
}