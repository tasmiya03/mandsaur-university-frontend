import { Component, EventEmitter, Output } from '@angular/core'; 
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-top-bar',
  imports: [RouterLink],
  templateUrl: './top-bar.component.html',
  styleUrl: './top-bar.component.css'
}) 
export class TopBarComponent {
  @Output() themeToggle = new EventEmitter<void>(); @Output() 
  searchToggle = new EventEmitter<void>(); darkMode = false; toggleTheme() {
   this.darkMode = !this.darkMode; this.themeToggle.emit(); } 
}
