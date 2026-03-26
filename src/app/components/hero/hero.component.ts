import { Component } from '@angular/core';
import { PORTFOLIO_DATA } from '../../data/portfolio-data';
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.component.html',
})
export class HeroComponent {
  hero = PORTFOLIO_DATA.hero;

  constructor(private scrollService: ScrollService) {}

  scrollTo(sectionId: string): void {
    this.scrollService.scrollTo(sectionId);
  }
}
