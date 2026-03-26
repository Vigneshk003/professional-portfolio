import { Component } from '@angular/core';
import { PORTFOLIO_DATA, SkillCategory } from '../../data/portfolio-data';

@Component({
  selector: 'app-skills',
  standalone: true,
  templateUrl: './skills.component.html',
})
export class SkillsComponent {
  skillCategories: SkillCategory[] = PORTFOLIO_DATA.skillCategories;
}
