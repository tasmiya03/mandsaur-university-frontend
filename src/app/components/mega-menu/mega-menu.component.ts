import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

export interface MenuLink {
  label: string;
  path?: string;
  pdfUrl?: string;
  children?: MenuLink[];
}
export interface MenuColumn { heading: string; links: MenuLink[] }
export interface MenuItem {
  label: string;
  path?: string;
  columns?: MenuColumn[];
  promo?: { title: string; text: string; button: string; path: string };
}

@Component({
  selector: 'app-mega-menu',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './mega-menu.component.html',
  styleUrl: './mega-menu.component.css'
})
export class MegaMenuComponent {
  @Input({ required: true }) item!: MenuItem;
  @Output() navigate = new EventEmitter<void>();

  private openLinks = new Set<MenuLink>();

  get isMobile(): boolean {
    return window.innerWidth <= 991;
  }

  isOpen(link: MenuLink): boolean {
    return this.openLinks.has(link);
  }

  onLinkClick(event: Event, link: MenuLink): void {
    if (link.children?.length) {
      // mobile par tap se submenu toggle (desktop par hover se khulta hai)
      if (this.isMobile) {
        event.preventDefault();
        this.openLinks.has(link)
          ? this.openLinks.delete(link)
          : this.openLinks.add(link);
      }
      return;
    }
    // leaf link: header ko batao ki menu band kar de
    this.navigate.emit();
  }

  setSubmenuDirection(event: MouseEvent): void {
    if (this.isMobile) return;   // mobile par direction ki zarurat nahi

    const menuItem = event.currentTarget as HTMLElement;
    const submenu = menuItem.querySelector(':scope > .tree-submenu') as HTMLElement;
    if (!submenu) return;

    submenu.style.display = 'block';
    submenu.style.visibility = 'hidden';

    const submenuWidth = submenu.offsetWidth;
    const parentRect = menuItem.getBoundingClientRect();
    const spaceRight = window.innerWidth - parentRect.right;
    const spaceLeft = parentRect.left;

    if (spaceRight < submenuWidth && spaceLeft >= submenuWidth) {
      menuItem.classList.add('open-left');
    } else {
      menuItem.classList.remove('open-left');
    }

    submenu.style.display = '';
    submenu.style.visibility = '';
  }
}