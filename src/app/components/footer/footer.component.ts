import { Component } from '@angular/core';
import { PORTFOLIO_DATA } from '../../data/portfolio-data';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
  ownerName = PORTFOLIO_DATA.footer.ownerName;
  socialLinks = PORTFOLIO_DATA.footer.socialLinks;
}
