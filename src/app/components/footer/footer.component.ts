import { Component } from '@angular/core';
import { PORTFOLIO_DATA } from '../../data/portfolio-data';
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
  ownerName = PORTFOLIO_DATA.footer.ownerName;

  constructor(private scrollService: ScrollService) {}

  scrollToTop(): void {
    this.scrollService.scrollTo('home');
  }
}
