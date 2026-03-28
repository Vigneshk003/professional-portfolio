import { Component } from '@angular/core';
import { PORTFOLIO_DATA, Project } from '../../data/portfolio-data';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [ScrollRevealDirective],
  templateUrl: './projects.component.html',
})
export class ProjectsComponent {
  projects: Project[] = PORTFOLIO_DATA.projects;
}
