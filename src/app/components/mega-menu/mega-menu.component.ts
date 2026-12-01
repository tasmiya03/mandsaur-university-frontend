import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

export interface MenuLink {
  label: string;
  path?: string;
  pdfUrl?: string;
  children?: MenuLink[];
}
export interface MenuColumn { heading: string; links: MenuLink[] }
export interface MenuItem { label: string; path?: string; columns?: MenuColumn[]; promo?: 
    { title: string; text: string; button: string; path: string } }

@Component({ selector: 'app-mega-menu', 
standalone: true, 
imports: [CommonModule, RouterLink],
 templateUrl: './mega-menu.component.html',
    styleUrl: './mega-menu.component.css'
})
export class MegaMenuComponent { 
    @Input({ required: true }) item!: MenuItem; 
    setSubmenuDirection(event: MouseEvent): void {
  const menuItem = event.currentTarget as HTMLElement;

  const submenu = menuItem.querySelector(
    ':scope > .tree-submenu'
  ) as HTMLElement;

  if (!submenu) return;

  // Temporarily show submenu to measure its width
  submenu.style.display = 'block';
  submenu.style.visibility = 'hidden';

  const submenuWidth = submenu.offsetWidth;
  const parentRect = menuItem.getBoundingClientRect();

  const viewportWidth = window.innerWidth;

  const spaceRight = viewportWidth - parentRect.right;
  const spaceLeft = parentRect.left;

  // Remove previous direction
  menuItem.classList.remove('open-left');

  // Decide submenu direction
  if (spaceRight < submenuWidth && spaceLeft >= submenuWidth) {
    menuItem.classList.add('open-left');
  } else {
    menuItem.classList.remove('open-left');
  }

  // Restore CSS visibility
  submenu.style.display = '';
  submenu.style.visibility = '';
}
}
