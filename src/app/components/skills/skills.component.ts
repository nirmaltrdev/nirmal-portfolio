import { Component, inject } from '@angular/core';
import { PortfolioDataService } from '../../services/portfolio-data.service';

@Component({
  selector: 'app-skills',
  standalone: true,
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']
})
export class SkillsComponent {
  private data = inject(PortfolioDataService);

  readonly skillGroups = this.data.skills;
  readonly coreCompetencies = this.data.coreCompetencies;
}
