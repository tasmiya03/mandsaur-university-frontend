import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  private sanitizer = inject(DomSanitizer);

  address = 'By Pass Square, Revas Devda Road, S.H.-31, Mandsaur (M.P) -458001';
  email = 'admissions@meu.edu.in';
  admissionPhone = '9424489426';
  receptionPhone = '9752122999';

  directionsUrl = 'https://www.google.com/maps/search/?api=1&query=Mandsaur+University+Mandsaur';
  mapUrl: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    'https://www.google.com/maps?q=Mandsaur+University+Mandsaur&output=embed'
  );

  cards = [
    { icon: 'bi-geo-alt',        title: 'Address',        text: this.address,        href: this.directionsUrl },
    { icon: 'bi-envelope',       title: 'Email',          text: this.email,          href: 'mailto:' + this.email },
    { icon: 'bi-mortarboard',    title: 'Admission Cell', text: this.admissionPhone, href: 'tel:' + this.admissionPhone },
    { icon: 'bi-telephone',      title: 'Reception',      text: this.receptionPhone, href: 'tel:' + this.receptionPhone }
  ];

  model = { name: '', phone: '', email: '', message: '' };
  sending = false;
  sent = false;

  submit(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    this.sending = true;

    // TODO: yahan apni API / backend call lagao
    setTimeout(() => {
      this.sending = false;
      this.sent = true;
      form.resetForm();
    }, 600);
  }
}