import { Component } from '@angular/core';
import { PORTFOLIO_DATA } from '../../data/portfolio-data';
import { ScrollService } from '../../services/scroll.service';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { CountUpDirective } from '../../directives/count-up.directive';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [ScrollRevealDirective, CountUpDirective],
  templateUrl: './hero.component.html',
})
export class HeroComponent {
  hero = PORTFOLIO_DATA.hero;

  constructor(private scrollService: ScrollService) {}

  scrollTo(sectionId: string): void {
    this.scrollService.scrollTo(sectionId);
  }
}
