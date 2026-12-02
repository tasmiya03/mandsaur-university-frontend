import { Component } from '@angular/core';

@Component({
  selector: 'app-about-leadership',
  standalone: true,
  imports: [],
  templateUrl: './about-leadership.component.html',
  styleUrl: './about-leadership.component.css'
})
export class AboutLeadershipComponent {
    leaders = [
    { role: 'Chancellor', headline: 'Shape Your Future with MU’s 30+ Year Legacy', text: 'Choosing the right university is one of the most important decisions of your life.' },
    { role: 'Vice Chancellor', headline: 'Be a Future-Ready Professional', text: 'Education should prepare you for a future that is constantly evolving.' },
    { role: 'Academic Dean', headline: 'Grow Every Day. Lead at Every Step.', text: 'From learner to leader, every day at MU helps you grow.' }
  ];

}
