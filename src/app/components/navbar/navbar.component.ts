import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PORTFOLIO_DATA } from '../../data/portfolio-data';
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  navLinks = PORTFOLIO_DATA.navLinks;
  isMobileMenuOpen = false;
  activeSection = 'home';
  scrollProgress = 0;
  isScrolled = false;

  private readonly sectionIds = ['home', 'skills', 'projects', 'contact'];

  constructor(private scrollService: ScrollService) {}

  @HostListener('window:scroll')
  onWindowScroll(): void {
    const scrollY = window.scrollY;
    const viewportHeight = window.innerHeight;

    this.isScrolled = scrollY > 50;

    let current = 'home';
    for (const id of this.sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportHeight * 0.35) {
          current = id;
        }
      }
    }
    this.activeSection = current;

    const docHeight = document.documentElement.scrollHeight - viewportHeight;
    this.scrollProgress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
  }

  scrollTo(sectionId: string): void {
    this.scrollService.scrollTo(sectionId);
    this.activeSection = sectionId;
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen = false;
  }
}
