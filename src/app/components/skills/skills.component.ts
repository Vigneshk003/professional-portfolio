import { Component } from '@angular/core';
import { PORTFOLIO_DATA, SkillCategory } from '../../data/portfolio-data';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [ScrollRevealDirective],
  templateUrl: './skills.component.html',
})
export class SkillsComponent {
  skillCategories: SkillCategory[] = PORTFOLIO_DATA.skillCategories;
}
