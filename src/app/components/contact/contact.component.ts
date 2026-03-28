import { Component } from '@angular/core';
import { PORTFOLIO_DATA } from '../../data/portfolio-data';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ScrollRevealDirective],
  templateUrl: './contact.component.html',
})
export class ContactComponent {
  contactHeading = PORTFOLIO_DATA.contactHeading;
  contactDescription = PORTFOLIO_DATA.contactDescription;
  contactLinks = PORTFOLIO_DATA.contactLinks;
}
