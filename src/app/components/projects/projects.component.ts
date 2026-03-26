import { Component } from '@angular/core';
import { PORTFOLIO_DATA, Project } from '../../data/portfolio-data';

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.component.html',
})
export class ProjectsComponent {
  projects: Project[] = PORTFOLIO_DATA.projects;
}
