import { Component, computed, inject, signal } from '@angular/core';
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

  /** null shows every group. */
  readonly filter = signal<string | null>(null);

  readonly visibleGroups = computed(() => {
    const f = this.filter();
    return f ? this.skillGroups.filter(g => g.category === f) : this.skillGroups;
  });

  readonly skillCount = this.skillGroups.reduce((n, g) => n + g.skills.length, 0);
}
