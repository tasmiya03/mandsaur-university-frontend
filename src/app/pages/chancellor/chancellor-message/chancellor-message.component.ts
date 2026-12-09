import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-chancellor-message',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './chancellor-message.component.html',
  styleUrls: ['../chancellor/chancellor.component.css', './chancellor-message.component.css']
})
export class ChancellorMessageComponent {
  @Input() photo = 'assets/img/narendra-nahata.jpg';   // TODO: Chancellor ki photo

  name = 'Mr. Narendra Nahata';
  designation = "Hon'ble Chancellor, Mandsaur University";
  heading = 'Prepare for Real-World Impact';

  lead ='We are living through a time of massive change. Industries are shifting overnight, technology is moving faster than ever, and standard career paths are disappearing. In this new world, a university cannot just be a place that hands you a degree. It must be a launchpad that transforms your potential into real-world leadership.';

  paragraphs = [
    'When we laid the first stones of this vision back in 1995 (B.R. Nahata College of Pharmacy) and 1996 (Mandsaur Institute of Technology), our goal was simple: to bring world-class, future-ready education right here to Central India. Today, Mandsaur University has grown into a vibrant, 900,000 sq. ft. universe of possibilities designed to help you learn, innovate, and excel. Our mission is to help you unleash your potential and thrive in a complex, ever-changing world.',
    'Choosing a university is a huge decision for any family. We are honoured to be chosen by 15000+ parents for 32 years and we are committed to helping you shape your dreams into a reality.',
    'Ensuring your safety, learning and growth are our mission. And we are delighted to welcome you to MU.'
  ];

  closing = 'Live your dream here.';
  signature = 'Narendra Nahata';
}