import { Component } from '@angular/core';
import { scrollToSection } from '../shared/scroll.util';


@Component({
  selector: 'app-dept-hero',
  standalone: true,
  imports: [],
  templateUrl: './dept-hero.component.html',
  styleUrl: './dept-hero.component.css'
})
export class DeptHeroComponent {

   go = scrollToSection;
}
