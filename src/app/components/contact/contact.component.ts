import { Component } from '@angular/core';
import { PORTFOLIO_DATA } from '../../data/portfolio-data';

@Component({
  selector: 'app-contact',
  standalone: true,
  templateUrl: './contact.component.html',
})
export class ContactComponent {
  contactHeading = PORTFOLIO_DATA.contactHeading;
  contactDescription = PORTFOLIO_DATA.contactDescription;
  contactLinks = PORTFOLIO_DATA.contactLinks;
}
