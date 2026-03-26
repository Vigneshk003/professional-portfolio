import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PORTFOLIO_DATA } from '../../data/portfolio-data';
import { ScrollService } from '../../services/scroll.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent implements OnInit, OnDestroy {
  navLinks = PORTFOLIO_DATA.navLinks;
  isMobileMenuOpen = false;
  activeSection = 'home';

  private sub!: Subscription;

  constructor(private scrollService: ScrollService) {}

  ngOnInit(): void {
    this.sub = this.scrollService.activeSection$.subscribe(
      (section) => (this.activeSection = section),
    );
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  scrollTo(sectionId: string): void {
    this.scrollService.scrollTo(sectionId);
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen = false;
  }
}
