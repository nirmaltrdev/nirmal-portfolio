import { Component, inject, signal } from '@angular/core';
import { PortfolioDataService, Experience } from '../../services/portfolio-data.service';

@Component({
  selector: 'app-experience',
  standalone: true,
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css']
})
export class ExperienceComponent {
  private data = inject(PortfolioDataService);

  /** How many points each role shows before "Show all". */
  readonly previewCount = 4;

  /** The SQL speed-up gets the chart; the rest are cards. */
  readonly featured = this.data.achievements[0];
  readonly otherAchievements = this.data.achievements.slice(1);

  readonly experiences: Experience[] = this.data.experiences;

  private open = signal<ReadonlySet<number>>(new Set());

  isOpen(i: number): boolean {
    return this.open().has(i);
  }

  toggle(i: number): void {
    const next = new Set(this.open());
    if (next.has(i)) next.delete(i);
    else next.add(i);
    this.open.set(next);
  }

  visiblePoints(job: Experience, i: number): string[] {
    return this.isOpen(i) ? job.description : job.description.slice(0, this.previewCount);
  }
}
